import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white py-4 px-6 flex justify-between items-center">
      <h1 className="text-lg font-bold">ServiceHub</h1>
      <div className="space-x-4">
        <Link to="/dashboard" className="hover:text-gray-300">Dashboard</Link>
        <Link to="/book-service" className="hover:text-gray-300">Book Service</Link>
        <Link to="/order-history" className="hover:text-gray-300">Orders</Link>
        <Link to="/profile" className="hover:text-gray-300">Profile</Link>
        <Link to="/notifications" className="hover:text-gray-300">Notifications</Link>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

