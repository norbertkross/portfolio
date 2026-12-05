import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../utils/content";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/works?project=${project.id}`}
      className="group flex h-full flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-4 transition-all hover:border-neutral-400"
    >
      {project.images.length > 0 && (
        <div className="relative flex aspect-video justify-center gap-3 overflow-hidden rounded-xl border border-neutral-100 bg-neutral-50">
          {project.images.slice(0, project.portrait ? 2 : 1).map((image) => (
            <img
              key={image}
              src={image}
              alt=""
              className={`h-full transition-transform duration-500 motion-safe:group-hover:scale-105 ${project.portrait ? "w-auto max-w-[45%] object-contain" : "w-full object-cover"}`}
              loading="lazy"
            />
          ))}
        </div>
      )}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-bold text-neutral-900">{project.name}</h3>
          <ExternalLink className="h-4 w-4 flex-none text-neutral-400 transition-colors group-hover:text-black" aria-hidden="true" />
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-neutral-500">{project.tagline}</p>
      </div>
    </Link>
  );
}
