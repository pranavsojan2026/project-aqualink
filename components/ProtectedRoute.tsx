// components/ProtectedRoute.tsx - Client-side route protection

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { Droplet } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export default function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    try {
      console.log('🔍 ProtectedRoute: Checking authentication...');
      const userData = await getCurrentUser();

      console.log('👤 ProtectedRoute: User data:', userData);

      // Not logged in
      if (!userData) {
        console.log('❌ ProtectedRoute: No user found, redirecting to login');
        router.push('/login');
        return;
      }

      // Check admin requirement
      if (requireAdmin && userData.role !== 'Admin') {
        console.log('❌ ProtectedRoute: Not admin, redirecting to dashboard');
        router.push('/dashboard'); // Changed from '/user' to '/dashboard'
        return;
      }

      // Authorized
      console.log('✅ ProtectedRoute: User authorized');
      setIsAuthorized(true);
      setIsLoading(false);
    } catch (err) {
      console.error('💥 ProtectedRoute: Auth check error:', err);
      router.push('/login');
    }
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="text-center">
          <Droplet className="h-16 w-16 text-blue-600 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Verifying access...</p>
        </div>
      </div>
    );
  }

  // Authorized - render children
  if (isAuthorized) {
    return <>{children}</>;
  }

  // Not authorized - show nothing (will redirect)
  return null;
}