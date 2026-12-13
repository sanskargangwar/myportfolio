import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../data/content";

function ProjectCard({ project, index }) {
  const { title, panelLabel, tag, description, stack, live, code, note, image, accent } = project;

  return (
    <motion.article
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-xl"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.08 * (index % 3) }}
      whileHover={{ y: -6 }}
    >
      {/* Screenshot, or a gradient panel when a project has none yet */}
      <div className="relative aspect-[2/1] overflow-hidden bg-black/40">
        {image ? (
          <img
            src={image}
            alt={`${title} screenshot`}
            width={960}
            height={470}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${accent}`}
            aria-hidden="true"
          >
            <span className="px-4 text-center text-2xl font-bold leading-tight text-white/90 drop-shadow sm:text-3xl">
              {panelLabel ?? title}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#1CD8D2]">{tag}</p>
        <h3 className="mt-1 text-2xl font-bold text-white">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-gray-300">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${title} tech stack`}>
          {stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-gray-200"
            >
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {!live && !code && note && <p className="text-sm italic text-gray-400">{note}</p>}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-200"
            >
              <FaExternalLinkAlt aria-hidden="true" /> Live Demo
              <span className="sr-only"> of {title} (opens in a new tab)</span>
            </a>
          )}
          {code && (
            <a
              href={code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <FaGithub aria-hidden="true" /> GitHub
              <span className="sr-only"> repository for {title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative w-full overflow-hidden bg-[#050507] px-6 py-24 text-white"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-20 right-0 h-[380px] w-[380px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1CD8D2] opacity-15 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          id="projects-heading"
          className="text-center text-4xl font-bold sm:text-5xl py-2 leading-normal bg-clip-text text-transparent bg-gradient-to-r from-[#1CD8D2] via-[#00bf8f] to-[#302b63]"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          My Work
        </motion.h2>
        <p className="mx-auto mt-3 mb-12 max-w-2xl text-center text-gray-300">
          Professional automation work and personal projects — AI-enabled products and MERN applications.
          Source code and live demos are linked where available.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <p className="mt-12 text-center">
          <a
            href="https://github.com/sanskargangwar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#1CD8D2] underline-offset-4 hover:underline"
          >
            <FaGithub aria-hidden="true" /> See more on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
