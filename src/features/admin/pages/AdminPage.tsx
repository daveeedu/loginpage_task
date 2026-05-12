import { useAuth } from '@/features/auth/hooks/use-auth';

export default function AdminPage() {
  const { user } = useAuth();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[#1C1B1F] font-poppins mb-6">Admin Panel</h1>
      <div className="bg-white rounded-xl border border-[#E2E2E2] p-6 shadow-sm">
        <p className="text-[#383838]">
          Welcome, <strong>{user?.firstName}</strong>. You have admin access.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#F4F4F4] rounded-xl p-4">
            <h3 className="font-semibold text-[#1C1B1F]">Users</h3>
            <p className="text-2xl font-bold text-[#6358DC] mt-2">—</p>
          </div>
          <div className="bg-[#F4F4F4] rounded-xl p-4">
            <h3 className="font-semibold text-[#1C1B1F]">Roles</h3>
            <p className="text-2xl font-bold text-[#6358DC] mt-2">—</p>
          </div>
          <div className="bg-[#F4F4F4] rounded-xl p-4">
            <h3 className="font-semibold text-[#1C1B1F]">Settings</h3>
            <p className="text-2xl font-bold text-[#6358DC] mt-2">—</p>
          </div>
        </div>
      </div>
    </div>
  );
}
