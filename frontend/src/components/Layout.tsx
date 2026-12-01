import { Link, NavLink, Outlet } from "react-router";

function Layout() {
  return (
    <div className="flex min-h-svh flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-lg font-semibold">
            Todo App
          </Link>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "font-medium text-indigo-600" : "text-slate-600 hover:text-slate-900"
            }
          >
            Accueil
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
