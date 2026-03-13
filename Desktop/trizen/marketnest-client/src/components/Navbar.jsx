import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-slate-100 to-slate-200 text-slate-900 px-8 py-5 flex justify-between items-center shadow-lg border-b border-slate-300">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold tracking-wide bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent hover:from-blue-700 hover:to-cyan-700 transition">
        MarketNest
      </Link>

      <div className="flex gap-8 items-center">
        <Link to="/" className="text-slate-700 hover:text-slate-900 transition font-medium">
          Marketplace
        </Link>

        {token && role === "brand" && (
          <>
            <Link to="/dashboard" className="text-slate-700 hover:text-slate-900 transition font-medium">
              Dashboard
            </Link>
            <Link to="/create-product" className="text-slate-700 hover:text-slate-900 transition font-medium">
              Create Product
            </Link>
            <Link to="/my-products" className="text-slate-700 hover:text-slate-900 transition font-medium">
              My Products
            </Link>
          </>
        )}

        {token && role === "customer" && (
          <Link to="/cart" className="text-slate-700 hover:text-slate-900 transition font-medium">
            Cart
          </Link>
        )}

        {!token && (
          <>
            <Link
              to="/login"
              className="bg-slate-900 text-white px-5 py-2 rounded-lg font-semibold hover:bg-slate-800 transition shadow-md"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-5 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition shadow-md"
            >
              Signup
            </Link>
          </>
        )}

        {token && (
          <button
            onClick={handleLogout}
            className="bg-red-500/10 border border-red-500 text-red-400 px-5 py-2 rounded-lg font-semibold hover:bg-red-500/20 transition"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}