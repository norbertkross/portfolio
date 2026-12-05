import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../utils/content";

export default function WorkSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const dialog = useRef<HTMLDialogElement>(null);
  const selected = projects.find(({ id }) => id === searchParams.get("project"));

  useEffect(() => {
    const element = dialog.current;
    if (selected && element && !element.open) element.showModal();
  }, [selected]);

  function closeProject() {
    setSearchParams((params) => {
      params.delete("project");
      return params;
    }, { replace: true, preventScrollReset: true });
  }

  return (
    <>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      {selected && (
        <dialog
          ref={dialog}
          data-project={selected.id}
          className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-white pb-20 pt-6 text-black"
          aria-labelledby="project-title"
          onClose={closeProject}
        >
          <div className="mx-auto max-w-4xl space-y-8 p-4">
            <form method="dialog">
              <button
                type="submit"
                className="absolute right-4 top-4 rounded-full p-2 transition-colors hover:bg-black hover:text-white"
                aria-label="Close project"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </form>
            {selected.images[0] && (
              <img
                className="h-64 w-full rounded-2xl bg-gray-50 object-contain"
                src={selected.images[0]}
                alt={`${selected.name} screenshot 1`}
              />
            )}
            <ul className="flex flex-wrap gap-2" aria-label="Project technologies and platforms">
              {selected.skills.map((skill) => (
                <li key={skill} className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-sm text-neutral-700">{skill}</li>
              ))}
            </ul>
            <div className="space-y-2">
              <p className="text-sm font-medium text-neutral-600">{selected.role}</p>
              <h2 id="project-title" className="text-4xl font-bold">{selected.name}</h2>
            </div>
            <p className="text-xl text-black/90">{selected.description}</p>
            {selected.links.length > 0 && (
              <div className="flex flex-wrap gap-4 py-4">
                {selected.links.map(({ label, url }) => (
                  <a
                    className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-2 text-white transition-colors hover:bg-gray-800"
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
            {selected.images.length > 1 && (
              <div className="grid gap-6 pt-4 sm:grid-cols-2 lg:grid-cols-3">
                {selected.images.slice(1).map((image, index) => (
                  <img key={image} className="h-64 w-full rounded-2xl border border-slate-200 bg-gray-50 object-contain" src={image} alt={`${selected.name} screenshot ${index + 2}`} loading="lazy" />
                ))}
              </div>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
