import React, { useState } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

const CATEGORIES = ["Coding", "Design", "Language", "Soft skills", "Other"];

export const SkillForm = ({ skill = null, onSaved, onCancel }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState(skill?.title ?? "");
  const [description, setDescription] = useState(skill?.description ?? "");
  const [category, setCategory] = useState(skill?.category ?? CATEGORIES[0]);
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const preview = file ? URL.createObjectURL(file) : skill?.image_url ?? null;

  async function uploadImage(imageFile) {
    const ext = imageFile.name.split(".").pop();
    const path = `${user.id}/${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from("skill-images")
      .upload(path, imageFile, {
        contentType: imageFile.type,
        upsert: true,
      });

    if (error) throw error;
    const { data } = supabase.storage.from("skill-images").getPublicUrl(path);
    return data.publicUrl;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) return;
    setError("");
    setSaving(true);

    try {
      let image_url = skill?.image_url ?? null;
      if (file) {
        image_url = await uploadImage(file);
      }

      const values = {
        title,
        description,
        category,
        image_url,
        user_id: user.id,
      };

      const { error } = skill
        ? await supabase.from("skills").update(values).eq("id", skill.id)
        : await supabase.from("skills").insert(values);

      if (error) throw error;

      if (!skill) {
        setTitle("");
        setDescription("");
        setCategory(CATEGORIES[0]);
        setFile(null);
      }
      if (onSaved) onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5"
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
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <label className="flex flex-col gap-1 text-sm font-semibold">
        Image (optional)
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="text-sm font-normal"
        />
      </label>

      {preview && (
        <img
          src={preview}
          alt="Preview"
          className="h-40 w-full rounded-lg object-cover"
        />
      )}

      {error && <p className="text-sm text-red-700">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={saving}
          className="flex-1 rounded-lg bg-teal-700 py-2 font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
        >
          {saving ? "Saving..." : skill ? "Save changes" : "Add skill"}
        </button>

        {skill && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-teal-700 px-4 py-2 text-teal-700"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};
export default SkillForm;