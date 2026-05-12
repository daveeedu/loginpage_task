import { Outlet } from 'react-router';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-[#F4F4F4]">
      <Outlet />
    </div>
  );
}
