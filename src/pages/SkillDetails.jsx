import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, CalendarDays, Tag, ImageOff } from "lucide-react";
import { supabase } from "../lib/supabase";
import { RequestButton } from "../components/RequestButton";

export function SkillDetails() {
  const { id } = useParams();
  const [skill, setSkill] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSkill() {
      const { data, error } = await supabase
        .from("skills")
        .select("*")
        .eq("id", id)
        .single();

      if (error) console.error(error);
      setSkill(data);
      setLoading(false);
    }
    loadSkill();
  }, [id]);

  if (loading) return <p className="text-slate-500">Loading...</p>;

  if (!skill) {
    return (
      <div className="text-center">
        <p className="text-slate-600">Skill not found.</p>
        <Link
          to="/browse"
          className="mt-3 inline-flex items-center gap-1 font-semibold text-teal-700"
        >
          <ArrowLeft size={16} /> Back to Browse
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        to="/browse"
        className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700"
      >
        <ArrowLeft size={16} /> Back to Browse
      </Link>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {skill.image_url ? (
          <img
            src={skill.image_url}
            alt={skill.title}
            className="h-72 w-full object-cover"
          />
        ) : (
          <div className="flex h-48 items-center justify-center bg-slate-100 text-slate-400">
            <ImageOff size={40} />
          </div>
        )}

        <div className="flex flex-col gap-4 p-6">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-3 py-1 text-teal-800">
              <Tag size={14} /> {skill.category}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <CalendarDays size={14} />
              {new Date(skill.created_at).toLocaleDateString()}
            </span>
          </div>

          <h1 className="break-words text-3xl font-bold">{skill.title}</h1>

          <p className="whitespace-pre-line break-words leading-relaxed text-slate-600">
            {skill.description || "No description provided."}
          </p>

          <div className="mt-2 border-t border-slate-200 pt-4">
            <RequestButton skill={skill} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillDetails;
