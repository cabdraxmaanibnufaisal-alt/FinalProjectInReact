import React, { useState } from "react";
import { supabase } from "../lib/supabase";

const STATUS_STYLE = {
  pending: "bg-amber-100 text-amber-800",
  accepted: "bg-teal-100 text-teal-800",
  rejected: "bg-red-100 text-red-800",
};

export const RequestList = ({ requests = [], canManage = false, onChanged }) => {
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  async function handleStatusChange(id, status) {
    setError("");
    setUpdatingId(id);
    const { error } = await supabase
      .from("requests")
      .update({ status })
      .eq("id", id);

    setUpdatingId(null);
    if (error) {
      setError(error.message);
      return;
    }
    if (onChanged) onChanged();
  }

  if (requests.length === 0) {
    return <p className="text-slate-500">No requests yet.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {error && <p className="text-sm text-red-700">{error}</p>}

      {requests.map((r) => (
        <div
          key={r.id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3"
        >
          <div>
            <p className="font-semibold">{r.skills?.title ?? "Skill"}</p>
            <p className="text-sm text-slate-500">
              {new Date(r.created_at).toLocaleDateString()}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                STATUS_STYLE[r.status] ?? "bg-slate-100 text-slate-800"
              }`}
            >
              {r.status}
            </span>

            {canManage && r.status === "pending" && (
              <>
                <button
                  type="button"
                  disabled={updatingId === r.id}
                  onClick={() => handleStatusChange(r.id, "accepted")}
                  className="rounded-lg bg-teal-700 px-3 py-1 text-sm text-white hover:bg-teal-800 disabled:opacity-50"
                >
                  Accept
                </button>
                <button
                  type="button"
                  disabled={updatingId === r.id}
                  onClick={() => handleStatusChange(r.id, "rejected")}
                  className="rounded-lg border border-red-700 px-3 py-1 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  Reject
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
export default RequestList;