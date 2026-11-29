import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, UserPlus, Search, Handshake } from "lucide-react";
import { supabase } from "../lib/supabase";
import SkillCard from "../components/SkillCard";

const STEPS = [
  { icon: UserPlus, title: "Create an account", text: "Sign up free and add the skills you can teach." },
  { icon: Search, title: "Find a skill", text: "Browse skills from other people and pick what you want to learn." },
  { icon: Handshake, title: "Swap", text: "Send a request. When it is accepted, start learning." },
];

export  function Home() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSkills() {
      const { data, error } = await supabase
        .from("skills")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(3);

      if (error) console.error(error);
      setSkills(data ?? []);
      setLoading(false);
    }
    loadSkills();
  }, []);

  return (
    <>
      <section className="max-w-2xl py-16">
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">
          Teach what you know. Learn what you want.
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Swap skills with people in your community.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800"
          >
            Sign up free <ArrowRight size={18} />
          </Link>
          <Link
            to="/browse"
            className="inline-flex items-center gap-2 rounded-lg border border-teal-700 px-5 py-3 font-semibold text-teal-700"
          >
            <Search size={18} /> Browse skills
          </Link>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold">How it works</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="mb-3 inline-flex rounded-lg bg-teal-100 p-3 text-teal-700">
                <Icon size={24} />
              </div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Newest skills</h2>
          <Link to="/browse" className="flex items-center gap-1 font-semibold text-teal-700">
            See all <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : skills.length === 0 ? (
          <p className="text-slate-500">No skills yet. Be the first to add one!</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <SkillCard key={s.id} skill={s} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}