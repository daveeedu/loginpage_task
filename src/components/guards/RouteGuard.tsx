import { Navigate, Outlet } from 'react-router';
import { useAppSelector } from '@/store/hooks';
import { ROUTES } from '@/config/routes';

interface RouteGuardProps {
  mode: 'authenticated' | 'guest';
}

export default function RouteGuard({ mode }: RouteGuardProps) {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  if (mode === 'authenticated') {
    return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.AUTH.LOGIN} replace />;
  }

  return isAuthenticated ? <Navigate to={ROUTES.HOME} replace /> : <Outlet />;
}
