import { Outlet } from 'react-router';

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-[#F4F4F4] flex">
      <aside className="w-64 bg-white border-r border-[#E2E2E2] p-6 hidden lg:block">
        <h2 className="text-xl font-bold text-[#6358DC] font-poppins mb-8">Admin</h2>
        <nav className="flex flex-col gap-2">
          <a
            href="/admin"
            className="text-[#1C1B1F] hover:text-[#6358DC] py-2 px-3 rounded-lg hover:bg-[#F4F4F4]"
          >
            Dashboard
          </a>
          <a
            href="/admin/users"
            className="text-[#1C1B1F] hover:text-[#6358DC] py-2 px-3 rounded-lg hover:bg-[#F4F4F4]"
          >
            Users
          </a>
          <a
            href="/admin/settings"
            className="text-[#1C1B1F] hover:text-[#6358DC] py-2 px-3 rounded-lg hover:bg-[#F4F4F4]"
          >
            Settings
          </a>
        </nav>
      </aside>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
