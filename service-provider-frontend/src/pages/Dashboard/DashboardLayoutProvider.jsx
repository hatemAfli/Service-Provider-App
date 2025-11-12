import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function DashboardLayoutProvider() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex md:w-72 flex-col p-4 gap-4 backdrop-blur-xl bg-white/10 ring-1 ring-white/20 shadow-2xl">
        <div className="flex items-center gap-3 rounded-2xl bg-white/10 ring-1 ring-white/20 p-4">
          <div className="h-10 w-10 rounded-xl bg-white text-indigo-700 flex items-center justify-center shadow">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 14c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z"
              />
            </svg>
          </div>
          <div className="min-w-0">
            <h2 className="text-white font-semibold truncate">
              {user?.name || "Unknown User"}
            </h2>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <Link
            to="/provider/categories"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white hover:bg-white/15 ring-1 ring-transparent hover:ring-white/20 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M3 6h18M3 12h18M3 18h18"
              />
            </svg>
            Services
          </Link>
          <Link
            to="/provider/favorites"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white hover:bg-white/15 ring-1 ring-transparent hover:ring-white/20 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            Favorite Providers
          </Link>
          <Link
            to="/provider/addService"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white hover:bg-white/15 ring-1 ring-transparent hover:ring-white/20 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 6v12m6-6H6"
              />
            </svg>
            Add Service
          </Link>
          <Link
            to="/provider/profile"
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white hover:bg-white/15 ring-1 ring-transparent hover:ring-white/20 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 14c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z"
              />
            </svg>
            Profile
          </Link>
        </nav>

        <div className="sticky bottom-0 left-0 right-0 pt-2 bg-gradient-to-t from-indigo-600 via-violet-600 to-transparent pb-4">
          <button
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 bg-white text-rose-700 font-medium py-2.5 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 9l3-3m0 0l3 3m-3-3v12"
              />
            </svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
        <div className="mt-4 md:mt-0">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
