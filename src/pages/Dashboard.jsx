import { useEffect, useState } from "react";
import { Navigate } from "react-router";
import { BookOpen, Clock, Send, Pencil, Trash2 } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import SkillForm from "../components/SkillForm";
import { RequestList } from "../components/RequestList";


function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5">
      <div className="rounded-lg bg-teal-100 p-3 text-teal-700">
        <Icon size={24} />
      </div>
      <div>
        <p className="text-3xl font-bold text-teal-700">{value}</p>
        <p className="text-sm text-slate-600">{label}</p>
      </div>
    </div>
  );
}

export function Dashboard() {
  const { user, loading } = useAuth();
  const [skills, setSkills] = useState([]);
  const [requests, setRequests] = useState([]);
  const [editing, setEditing] = useState(null);

  async function loadSkills() {
    if (!user) return;
    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    if (error) console.error(error);
    setSkills(data ?? []);
  }

  async function loadRequests() {
    if (!user) return;
    const { data, error } = await supabase
      .from("requests")
      .select("*, skills(title, user_id)")
      .order("created_at", { ascending: false });
    if (error) console.error(error);
    setRequests(data ?? []);
  }

  useEffect(() => {
    if (user) {
      loadSkills();
      loadRequests();
    }
  }, [user]);

  if (loading) return <p className="text-slate-500">Loading...</p>;
  if (!user) return <Navigate to="/auth" replace />;

  async function handleDelete(id) {
    if (!window.confirm("Delete this skill?")) return;
    const { error } = await supabase.from("skills").delete().eq("id", id);
    if (error) return console.error(error);
    if (editing?.id === id) setEditing(null);
    loadSkills();
    loadRequests();
  }

  function handleSaved() {
    setEditing(null);
    loadSkills();
  }

  const received = requests.filter((r) => r.skills?.user_id === user.id);
  const sent = requests.filter((r) => r.from_user === user.id);
  const pending = received.filter((r) => r.status === "pending").length;

  return (
    <>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-1 text-slate-600">Welcome, {user.email}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={BookOpen} label="My skills" value={skills.length} />
        <StatCard icon={Clock} label="Pending requests" value={pending} />
        <StatCard icon={Send} label="Requests sent" value={sent.length} />
      </div>

       <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-3 text-xl font-semibold">
            {editing ? "Edit skill" : "Add a skill"}
          </h2>
          <SkillForm
            key={editing?.id ?? "new"}
            skill={editing}
            onSaved={handleSaved}
            onCancel={() => setEditing(null)}
          />
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold">My skills</h2>
          {skills.length === 0 && <p className="text-slate-500">No skills yet.</p>}
          <div className="flex flex-col gap-2">
            {skills.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  {s.image_url && (
                    <img src={s.image_url} alt="" className="h-12 w-12 rounded-lg object-cover" />
                  )}
                  <div>
                    <p className="font-semibold">{s.title}</p>
                    <p className="text-sm text-slate-500">{s.category}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditing(s);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="flex items-center gap-1 rounded-lg border border-teal-700 px-3 py-1 text-sm text-teal-700"
                  >
                    <Pencil size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="flex items-center gap-1 rounded-lg border border-red-700 px-3 py-1 text-sm text-red-700"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-3 text-xl font-semibold">Requests received</h2>
          <RequestList requests={received} canManage onChanged={loadRequests} />
        </section>
        <section>
          <h2 className="mb-3 text-xl font-semibold">Requests sent</h2>
          <RequestList requests={sent} onChanged={loadRequests} />
        </section>
      </div>
    </>
  );
}
