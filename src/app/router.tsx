import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router';
import { ROUTES } from '@/config/routes';
import { UserRole } from '@/config/constants';
import { RouteGuard } from '@/components/guards';
import { RoleGuard } from '@/components/guards';
import { AuthLayout, MainLayout, AdminLayout } from '@/components/layout';
import { PageSkeleton } from '@/components/feedback/Skeleton';

const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'));
const AdminPage = lazy(() => import('@/features/admin/pages/AdminPage'));

function LazyPage({
  Component,
}: {
  Component: React.LazyExoticComponent<() => React.JSX.Element>;
}) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Component />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={ROUTES.AUTH.LOGIN} replace />,
  },

  // Guest routes (unauthenticated only)
  {
    element: <RouteGuard mode="guest" />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: ROUTES.AUTH.LOGIN,
            element: <LazyPage Component={LoginPage} />,
          },
        ],
      },
    ],
  },

  // Authenticated routes
  {
    element: <RouteGuard mode="authenticated" />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: ROUTES.HOME,
            element: <LazyPage Component={DashboardPage} />,
          },
          {
            path: ROUTES.DASHBOARD.ROOT,
            element: <LazyPage Component={DashboardPage} />,
          },
        ],
      },

      // Admin routes (role-restricted)
      {
        element: <RoleGuard allowedRoles={[UserRole.ADMIN]} />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              {
                path: ROUTES.ADMIN.ROOT,
                element: <LazyPage Component={AdminPage} />,
              },
            ],
          },
        ],
      },
    ],
  },
]);
