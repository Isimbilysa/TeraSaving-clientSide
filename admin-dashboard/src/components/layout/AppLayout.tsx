import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/auth';

export default function AppLayout() {
  const { pathname } = useLocation();
  const logout = useAuthStore((s) => s.logout);

  return (
    <div className="min-h-full grid grid-cols-[260px_1fr]">
      <aside className="bg-primary-50 border-r border-primary-100 p-4">
        <h1 className="text-primary-700 font-semibold text-xl mb-6">TeraSave Admin</h1>
        <nav className="flex flex-col gap-2 text-sm">
          <NavLink to="/" end className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-primary-100 text-primary-800' : 'hover:bg-primary-100'}`}>Dashboard</NavLink>
          <NavLink to="/customers" className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-primary-100 text-primary-800' : 'hover:bg-primary-100'}`}>Customers</NavLink>
          <NavLink to="/devices" className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-primary-100 text-primary-800' : 'hover:bg-primary-100'}`}>Device Verification</NavLink>
          <NavLink to="/transactions" className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-primary-100 text-primary-800' : 'hover:bg-primary-100'}`}>Transactions</NavLink>
        </nav>
      </aside>
      <main className="flex flex-col">
        <header className="h-14 border-b flex items-center justify-between px-4">
          <span className="text-slate-600">{pathname}</span>
          <button onClick={logout} className="text-sm px-3 py-1.5 bg-primary-600 text-white rounded">Logout</button>
        </header>
        <div className="p-6 bg-white flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
}


