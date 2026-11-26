import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export function Auth() {
  const {signUp, signIn} = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (mode === "login") {
      const { error } = await signIn (email,password);
      if (error) return setError(error.message);
      navigate("/dashboard");
    } else {
      const { error } = await signUp( email, password );
      if (error) return setError(error.message);
      setMessage("Account created. You can log in now.");
      setMode("login");
    }
  }

  return (
    <div className="mx-auto max-w-sm rounded-xl border border-slate-200 bg-white p-8">
      <h1 className="mb-6 text-2xl font-bold">
        {mode === "login" ? "Welcome back" : "Create account"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Password
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 font-normal"
          />
        </label>

        {error && <p className="text-sm text-red-700">{error}</p>}
        {message && <p className="text-sm text-teal-700">{message}</p>}

        <button
          type="submit"
          className="rounded-lg bg-teal-700 py-2 font-semibold text-white hover:bg-teal-800"
        >
          {mode === "login" ? "Log in" : "Register"}
        </button>
      </form>

      <button
        onClick={() => setMode(mode === "login" ? "register" : "login")}
        className="mt-4 text-sm text-teal-700"
      >
        {mode === "login" ? "No account? Register" : "Have an account? Log in"}
      </button>
    </div>
  );
}