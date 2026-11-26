import { useEffect, useState } from "react";
import { Link } from "react-router";
import { supabase } from "../lib/supabase";
import SkillCard from "../components/SkillCard";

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
        <h1 className="text-4xl font-bold md:text-5xl">
          Teach what you know. Learn what you want.
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Swap skills with people in your community.
        </p>
        <Link
          to="/auth"
          className="mt-6 inline-block rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white"
        >
          Sign up free
        </Link>
      </section>

      <h2 className="mb-4 text-2xl font-semibold">Newest skills</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <SkillCard key={s.id} skill={s} />
          ))}
        </div>
      )}
    </>
  );
}
