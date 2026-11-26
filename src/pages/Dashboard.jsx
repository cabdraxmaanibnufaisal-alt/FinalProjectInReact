import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

const CATEGORIES = ["Coding", "Design", "Language", "Soft skills", "Other"];

export  function Dashboard() {
  const { user } = useAuth();
  const [skills, setSkills] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [file, setFile] = useState(null); // sawirka cusub
  const [currentImage, setCurrentImage] = useState(null); // sawirka jira (edit)
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadSkills() {
    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    setSkills(data ?? []);
  }

  useEffect(() => {
    loadSkills();
  }, []);

  async function uploadImage(file) {
    const ext = file.name.split(".").pop();
    const path = `${user.id}/${Date.now()}.${ext}` ;

    const { error } = await supabase.storage
      .from("skills-images")
      .upload(path, file);
    if (error) throw error;

    const { data } = supabase.storage.from("skills-images").getPublicUrl(path);
    return data.publicUrl;
  }

  function resetForm() {
    setTitle("");
    setDescription("");
    setCategory(CATEGORIES[0]);
    setFile(null);
    setCurrentImage(null);
    setEditingId(null);
  }

  function startEdit(skill) {
    setEditingId(skill.id);
    setTitle(skill.title);
    setDescription(skill.description ?? "");
    setCategory(skill.category);
    setCurrentImage(skill.image_url);
    setFile(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      let image_url = currentImage;
      if (file) image_url = await uploadImage(file);

      const values = { title, description, category, image_url };

      const { error } = editingId
        ? await supabase.from("skills").update(values).eq("id", editingId)
        : await supabase.from("skills").insert(values);

      if (error) throw error;

      resetForm();
      loadSkills();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const { error } = await supabase.from("skills").delete().eq("id", id);
    if (error) return setError(error.message);
    if (editingId === id) resetForm();
    loadSkills();
  }

  const preview = file ? URL.createObjectURL(file) : currentImage;

  return (
    <>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-1 text-slate-600">Logged in as {user.email}</p>

      <h2 className="mb-3 mt-8 text-xl font-semibold">
        {editingId ? "Edit skill" : "Add a skill"}
      </h2>
      <form
        onSubmit={handleSubmit}
        className="flex max-w-md flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5"
      >
        <input
          required
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2"
        />
        <textarea
          rows={3}
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2"
        >
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <label className="flex flex-col gap-1 text-sm font-semibold">
          Image (optional)
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0] ?? null)}
            className="text-sm font-normal"
          />
        </label>
        {preview && (
          <img src={preview} alt="Preview" className="h-40 w-full rounded-lg object-cover" />
        )}

        {error && <p className="text-sm text-red-700">{error}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-lg bg-teal-700 py-2 font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Save changes" : "Add skill"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-teal-700 px-4 py-2 text-teal-700"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <h2 className="mb-3 mt-8 text-xl font-semibold">My skills</h2>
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
                onClick={() => startEdit(s)}
                className="rounded-lg border border-teal-700 px-3 py-1 text-sm text-teal-700"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(s.id)}
                className="rounded-lg border border-red-700 px-3 py-1 text-sm text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}