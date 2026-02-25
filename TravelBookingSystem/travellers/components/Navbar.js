'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useUser } from '@/context/UserContext';
import { useCart } from '@/context/CartContext';
import { Plane, ShoppingCart, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useUser();
  const { items } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-2xl font-light tracking-wider">
          <Plane className="w-6 h-6 text-amber-500" />
          <span>Voyager</span>
        </Link>

        {/* Desktop Navigation (hidden on mobile) */}
        <ul className="hidden md:flex items-center gap-6">
          <li><Link href="/" className="text-gray-300 hover:text-white transition">Home</Link></li>
          {user && (
            <li><Link href="/dashboard" className="text-gray-300 hover:text-white transition">Dashboard</Link></li>
          )}
          {user?.isAdmin && (
            <li><Link href="/admin" className="text-gray-300 hover:text-white transition">Admin</Link></li>
          )}
          <li>
            <Link href="/cart" className="relative text-gray-300 hover:text-white transition">
              <ShoppingCart className="w-5 h-5" />
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </Link>
          </li>
          {user ? (
            <li>
              <button
                onClick={logout}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
              >
                Logout
              </button>
            </li>
          ) : (
            <>
              <li><Link href="/login" className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition">Login</Link></li>
              <li><Link href="/signup" className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 transition">Sign Up</Link></li>
            </>
          )}
        </ul>

        {/* Mobile menu button and cart icon */}
        <div className="flex items-center gap-4 md:hidden">
          <Link href="/cart" className="relative text-gray-300 hover:text-white transition">
            <ShoppingCart className="w-5 h-5" />
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {items.length}
              </span>
            )}
          </Link>
          <button
            onClick={toggleMenu}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10 py-4 px-6">
          <ul className="flex flex-col space-y-4">
            <li><Link href="/" onClick={toggleMenu} className="block text-gray-300 hover:text-white transition">Home</Link></li>
            {user && (
              <li><Link href="/dashboard" onClick={toggleMenu} className="block text-gray-300 hover:text-white transition">Dashboard</Link></li>
            )}
            {user?.isAdmin && (
              <li><Link href="/admin" onClick={toggleMenu} className="block text-gray-300 hover:text-white transition">Admin</Link></li>
            )}
            {user ? (
              <li>
                <button
                  onClick={() => { logout(); toggleMenu(); }}
                  className="w-full text-left px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-gray-300"
                >
                  Logout
                </button>
              </li>
            ) : (
              <>
                <li><Link href="/login" onClick={toggleMenu} className="block px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-gray-300 text-center">Login</Link></li>
                <li><Link href="/signup" onClick={toggleMenu} className="block px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 transition text-white text-center">Sign Up</Link></li>
              </>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
}