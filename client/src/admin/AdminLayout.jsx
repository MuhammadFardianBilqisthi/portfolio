import { Link, NavLink, Outlet } from 'react-router';
import { useAuth } from './AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import { ArrowUpRightIcon, FolderIcon, InboxIcon, LayersIcon, LogOutIcon } from '../components/Icons';

const NAV_ITEMS = [
  { to: '/admin/projects', label: 'Projects', Icon: FolderIcon },
  { to: '/admin/skills', label: 'Skills', Icon: LayersIcon },
  { to: '/admin/messages', label: 'Messages', Icon: InboxIcon },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();

  return (
    <div className="min-h-screen bg-zinc-50 md:grid md:grid-cols-[248px_minmax(0,1fr)] dark:bg-zinc-950">
      <aside className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur md:flex md:h-screen md:flex-col md:border-r md:border-b-0 dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="flex items-center justify-between px-5 py-4 md:py-6">
          <Link to="/admin" className="font-heading text-lg font-bold">
            Admin<span className="text-accent-600 dark:text-accent-400">.</span>
          </Link>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button type="button" onClick={logout} className="btn btn-outline !px-3 !py-2" aria-label="Log out">
              <LogOutIcon className="size-4" />
            </button>
          </div>
        </div>

        <nav aria-label="Admin navigation" className="px-3 pb-3 md:flex-1 md:pb-0">
          <ul className="flex gap-1 overflow-x-auto md:flex-col">
            {NAV_ITEMS.map(({ to, label, Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium whitespace-nowrap transition ${
                      isActive
                        ? 'bg-accent-50 text-accent-700 dark:bg-accent-950 dark:text-accent-300'
                        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                    }`
                  }
                >
                  <Icon className="size-[18px]" /> {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden space-y-3 border-t border-zinc-200 p-4 md:block dark:border-zinc-800">
          <p className="text-muted truncate text-xs" title={admin?.email}>
            Signed in as <span className="font-medium text-zinc-900 dark:text-zinc-100">{admin?.email}</span>
          </p>
          <a href="/" target="_blank" rel="noreferrer" className="text-muted flex items-center gap-2 text-sm hover:text-zinc-900 dark:hover:text-white">
            <ArrowUpRightIcon className="size-4" /> View site
          </a>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button type="button" onClick={logout} className="btn btn-outline flex-1 !py-2">
              <LogOutIcon className="size-4" /> Log out
            </button>
          </div>
        </div>
      </aside>

      <main id="main" className="px-5 py-8 md:px-10 md:py-10">
        <div className="mx-auto max-w-5xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
