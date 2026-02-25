'use server';

import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function createUser({ name, email, password }) {
  try {
    await connectDB();
    const existing = await User.findOne({ email });
    if (existing) return { success: false, error: 'Email already registered' };

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      isAdmin: email === 'admin111@gmail.com',
    });

    return {
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
    };
  } catch (error) {
    console.error('Signup error:', error);
    return { success: false, error: 'Signup failed' };
  }
}

export async function verifyUser({ email, password }) {
  try {
    await connectDB();
    let user = await User.findOne({ email });

    // If user doesn't exist, create one (demo mode)
    if (!user) {
      const hashed = await bcrypt.hash(password, 10);
      user = await User.create({
        name: email.split('@')[0],
        email,
        password: hashed,
        isAdmin: email === 'admin111@gmail.com',
      });
    } else {
      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) return { success: false, error: 'Invalid email or password' };
    }

    return {
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
      },
    };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, error: 'Login failed' };
  }
}

// ✅ NEW: Get all users (for admin)
export async function getAllUsers() {
  try {
    await connectDB();
    const users = await User.find({}).select('-password').lean(); // exclude password
    return { success: true, users: JSON.parse(JSON.stringify(users)) };
  } catch (error) {
    console.error('Error fetching users:', error);
    return { success: false, error: 'Failed to fetch users' };
  }
}