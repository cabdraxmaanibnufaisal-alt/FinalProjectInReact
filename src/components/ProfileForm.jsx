import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

export function ProfileForm() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [wantsToLearn, setWantsToLearn] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    async function loadProfile() {
      const { data, error } = await supabase
        .from("profile")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (error) return console.error(error);
      if (data) {
        setName(data.name ?? "");
        setBio(data.bio ?? "");
        setWantsToLearn(data.wants_to_learn ?? "");
      }
    }
    loadProfile();
  }, [user?.id]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) return;
    setError("");
    setMessage("");
    setSaving(true);

    const { error } = await supabase.from("profile").upsert({
      id: user.id,
      name,
      bio,
      wants_to_learn: wantsToLearn,
    });

    setSaving(false);
    if (error) return setError(error.message);
    setMessage("Profile saved.");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-md flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5"
    >
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Name
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 font-normal"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Bio
        <textarea
          rows={3}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 font-normal"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        I want to learn
        <input
          placeholder="e.g. English, React"
          value={wantsToLearn}
          onChange={(e) => setWantsToLearn(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 font-normal"
        />
      </label>

      {error && <p className="text-sm text-red-700">{error}</p>}
      {message && <p className="text-sm text-teal-700">{message}</p>}

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 py-2 font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
      >
        <Save size={16} />
        {saving ? "Saving..." : "Save profile"}
      </button>
    </form>
  );
}
