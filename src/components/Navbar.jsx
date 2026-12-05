import { Link, useNavigate } from "react-router";

import { useAuth } from "../context/AuthContext";
import { LayoutDashboard, LogIn, LogOut, Search, Handshake, User } from "lucide-react";

export  function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate("/");
  }

  return (
    <nav className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold text-teal-700">
        <Handshake size={24} />
        SkillSwap
      </Link>
      <div className="flex items-center gap-5">
        <Link to="/browse" className="flex items-center gap-1 hover:text-teal-700">
          <Search size={18} />
          Browse
        </Link>
        {user ? (
          <>
            <Link to="/dashboard" className="flex items-center gap-1 hover:text-teal-700">
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <Link to="/profile" className="flex items-center gap-1 hover:text-teal-700">
                  <User size={18} />
                  Profile
                </Link>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1 rounded-lg border border-teal-700 px-4 py-2 text-teal-700"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </>
        ) : (
          <Link
            to="/auth"
            className="flex items-center gap-1 rounded-lg bg-teal-700 px-4 py-2 text-white"
          >
            <LogIn size={16} />
            Sign in
          </Link>
        )}
      </div>
    </nav>
  );
}