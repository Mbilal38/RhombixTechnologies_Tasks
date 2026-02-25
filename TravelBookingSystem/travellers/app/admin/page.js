'use client';

import { useEffect } from 'react';
import { useUser } from '@/context/UserContext';
import AdminDashboard from '@/components/AdminDashboard';

export default function AdminPage() {
  const { requireAdmin } = useUser();

  useEffect(() => {
    requireAdmin();
  }, [requireAdmin]);

  return <AdminDashboard />;
}