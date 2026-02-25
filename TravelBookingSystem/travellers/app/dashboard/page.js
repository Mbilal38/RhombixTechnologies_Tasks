'use client';

import { useEffect } from 'react';
import { useUser } from '@/context/UserContext';
import UserDashboard from '@/components/UserDashboard';

export default function DashboardPage() {
  const { requireAuth } = useUser();

  useEffect(() => {
    requireAuth();
  }, [requireAuth]);

  return <UserDashboard />;
}