import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

export const RequestButton = ({ skill }) => {
  const { user } = useAuth();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkExisting() {
      if (!user || !skill?.id) return;
      const { data } = await supabase
        .from("requests")
        .select("id")
        .eq("skill_id", skill.id)
        .eq("from_user", user.id)
        .maybeSingle();

      if (data) setSent(true);
    }
    checkExisting();
  }, [user, skill?.id]);

  // 1. Haddii uusan qofku soo gelin
  if (!user) {
    return (
      <Link
        to="/auth"
        className="inline-block rounded-lg bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800"
      >
        Log in to request swap
      </Link>
    );
  }

  // 2. Haddii qofku yahay milkiilaha xirfaddan
  if (user.id === skill?.user_id) {
    return (
      <p className="text-sm font-medium text-slate-500">
        This is your skill.
      </p>
    );
  }

  // 3. Dirista codsiga
  async function handleRequest() {
    setError("");
    setSending(true);

    const { error } = await supabase.from("requests").insert({
      skill_id: skill.id,
      from_user: user.id,
      status: "pending",
    });

    setSending(false);
    if (error) {
      setError(error.message);
      return;
    }
    setSent(true);
  }

  if (sent) {
    return (
      <p className="rounded-lg bg-teal-50 px-4 py-2.5 text-sm font-semibold text-teal-800">
        Request sent! Check your dashboard for updates.
      </p>
    );
  }

  return (
    <div>
      {error && <p className="mb-2 text-sm text-red-700">{error}</p>}
      <button
        type="button"
        disabled={sending}
        onClick={handleRequest}
        className="rounded-lg bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800 disabled:opacity-50"
      >
        {sending ? "Sending request..." : "Request skill swap"}
      </button>
    </div>
  );
};

export default RequestButton;
