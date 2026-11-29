import { Link } from "react-router";

export  function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-slate-600 sm:flex-row">
        <p>© {new Date().getFullYear()} SkillSwap. Teach what you know, learn what you want.</p>
        <nav className="flex gap-5">
          <Link to="/" className="hover:text-teal-700">Home</Link>
          <Link to="/browse" className="hover:text-teal-700">Browse</Link>
          <Link to="/auth" className="hover:text-teal-700">Sign in</Link>
        </nav>
      </div>
    </footer>
  );
}