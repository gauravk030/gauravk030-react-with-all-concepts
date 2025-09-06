import { Link } from "react-router-dom";
import { getUser,logout } from "../../../../services/Auth";
export default function Dashboard() {
  const user = getUser();

  return (
    <div className="p-6">
      <h1>Welcome, {user?.username} 👋</h1>
      <p>Role: {user?.role}</p>

      {user?.role === "admin" && (
        <Link
          to="/admin"
          className="block mt-4 bg-purple-600 text-white px-4 py-2 rounded"
        >
          Go to Admin Page
        </Link>
      )}

      <button
        onClick={() => {
          logout();
          window.location.href = "/login";
        }}
        className="mt-6 bg-red-600 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
