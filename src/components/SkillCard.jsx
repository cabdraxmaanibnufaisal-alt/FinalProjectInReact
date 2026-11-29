import { useState } from "react";
import { Link } from "react-router";

const LIMIT = 100; // tirada xarfaha ka hor "See more"

export default function SkillCard({ skill }) {
  const [expanded, setExpanded] = useState(false);

  const description = skill.description ?? "";
  const isLong = description.length > LIMIT;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      {skill.image_url && (
        <img
          src={skill.image_url}
          alt={skill.title}
          className="h-40 w-full object-cover"
        />
      )}
      <div className="flex flex-col gap-2 p-5">
        <span className="self-start rounded-full bg-teal-100 px-3 py-1 text-sm text-teal-800">
          {skill.category}
        </span>
        <h3 className="text-lg font-semibold">{skill.title}</h3>

        <p className="break-words text-sm text-slate-600">
          {isLong && !expanded
            ? description.slice(0, LIMIT) + "..."
            : description}
        </p>

        {isLong && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="self-start text-sm font-semibold text-teal-700"
          >
            {expanded ? "See less" : "See more"}
          </button>
        )}

        <Link to={`/skills/${skill.id}`} className="mt-2 font-semibold text-teal-700">
          View details
        </Link>
      </div>
    </div>
  );
}