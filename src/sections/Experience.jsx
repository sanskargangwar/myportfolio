import { motion } from "framer-motion";
import { experiences } from "../data/content";

function ExperienceItem({ exp, index }) {
  return (
    <motion.li
      className="relative pl-8 sm:pl-10"
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.05 * index }}
    >
      {/* Timeline marker */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 h-4 w-4 -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.1)]"
      />

      <article className="rounded-2xl border border-gray-700/70 bg-gray-900/80 p-6 shadow-lg backdrop-blur sm:p-7">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-xl font-semibold sm:text-2xl">{exp.role}</h3>
          <p className="text-sm font-medium text-[#1CD8D2]">{exp.duration}</p>
        </div>
        <p className="mt-1 text-gray-400">
          {exp.company}
          {exp.location ? ` · ${exp.location}` : ""}
        </p>

        {exp.projects ? (
          exp.projects.map((proj) => (
            <div key={proj.name} className="mt-5">
              <h4 className="font-semibold text-[#1CD8D2]">{proj.name}</h4>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-gray-300 marker:text-[#00bf8f]">
                {proj.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-300 marker:text-[#00bf8f]">
            {exp.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {exp.stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-gray-200"
            >
              {s}
            </li>
          ))}
        </ul>
      </article>
    </motion.li>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative w-full overflow-hidden bg-black px-6 pt-24 pb-12 text-white"
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        <h2
          id="experience-heading"
          className="mb-12 text-center text-4xl font-semibold sm:text-5xl"
        >
          Experience
        </h2>

        <div className="relative ml-2 border-l-2 border-white/20 sm:ml-4">
          <ol className="flex flex-col gap-10">
            {experiences.map((exp, i) => (
              <ExperienceItem key={`${exp.company}-${exp.role}`} exp={exp} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
