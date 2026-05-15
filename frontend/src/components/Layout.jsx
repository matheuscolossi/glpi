import { ClipboardList, Home, LogOut, Moon, PlusCircle, Sun, Users } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

import { useAuth } from "../contexts/AuthContext.jsx";
import { useTheme } from "../contexts/ThemeContext.jsx";

const roleLabels = {
  REQUESTER: "Requerente",
  TECHNICIAN: "Tecnico",
  ADMIN: "Administrador"
};

function SidebarLink({ to, icon: Icon, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex min-h-10 items-center gap-3 rounded px-3 text-sm font-medium transition ${
          isActive
            ? "bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-100"
            : "text-slate-600 hover:bg-slate-100 hover:text-ink dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
        }`
      }
    >
      <Icon size={18} aria-hidden="true" />
      {children}
    </NavLink>
  );
}

export default function Layout() {
  const { user, logout } = useAuth();
  const { isDarkTheme, toggleTheme } = useTheme();
  const ThemeIcon = isDarkTheme ? Sun : Moon;

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-line bg-white px-4 py-5 dark:border-slate-800 dark:bg-slate-900 lg:block">
        <div className="flex h-full flex-col">
          <div>
            <div className="flex items-center gap-3 px-2">
              <span className="flex size-10 items-center justify-center rounded bg-brand-600 text-lg font-bold text-white">C</span>
              <div>
                <h1 className="text-base font-semibold text-ink dark:text-white">Cham</h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">Help Desk</p>
              </div>
            </div>

            <nav className="mt-8 grid gap-1">
              <SidebarLink to="/" icon={Home}>Dashboard</SidebarLink>
              <SidebarLink to="/tickets" icon={ClipboardList}>Chamados</SidebarLink>
              <SidebarLink to="/tickets/new" icon={PlusCircle}>Novo chamado</SidebarLink>
              {user?.role === "ADMIN" && <SidebarLink to="/users/new" icon={Users}>Novo usuario</SidebarLink>}
            </nav>
          </div>

          <div className="mt-auto border-t border-line pt-4 dark:border-slate-800">
            <button
              onClick={toggleTheme}
              className="mb-4 flex min-h-10 w-full items-center gap-3 rounded px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-ink dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              aria-label={isDarkTheme ? "Ativar tema claro" : "Ativar tema escuro"}
            >
              <ThemeIcon size={18} aria-hidden="true" />
              {isDarkTheme ? "Tema claro" : "Tema escuro"}
            </button>
            <p className="px-2 text-sm font-semibold text-ink dark:text-white">{user?.name}</p>
            <p className="px-2 text-xs text-slate-500 dark:text-slate-400">{roleLabels[user?.role]}</p>
            <button
              onClick={logout}
              className="mt-4 flex min-h-10 w-full items-center gap-3 rounded px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-ink dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <LogOut size={18} aria-hidden="true" />
              Sair
            </button>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-line bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 lg:hidden">
          <div className="flex items-center justify-between">
            <strong className="text-base text-ink dark:text-white">Cham</strong>
            <div className="flex items-center gap-1">
              <button onClick={toggleTheme} className="rounded p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" aria-label={isDarkTheme ? "Ativar tema claro" : "Ativar tema escuro"}>
                <ThemeIcon size={20} />
              </button>
              <button onClick={logout} className="rounded p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Sair">
                <LogOut size={20} />
              </button>
            </div>
          </div>
          <nav className="mt-3 grid grid-cols-3 gap-2">
            <SidebarLink to="/" icon={Home}>Inicio</SidebarLink>
            <SidebarLink to="/tickets" icon={ClipboardList}>Chamados</SidebarLink>
            <SidebarLink to="/tickets/new" icon={PlusCircle}>Novo</SidebarLink>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
