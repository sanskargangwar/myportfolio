import { motion } from "framer-motion";
import { FaGraduationCap, FaCertificate, FaExternalLinkAlt, FaTrophy } from "react-icons/fa";
import { education, certifications, achievements } from "../data/content";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, delay: 0.08 * i },
});

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative w-full overflow-hidden bg-[#050507] px-6 pt-12 pb-24 text-white"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1CD8D2] opacity-15 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <h2
          id="education-heading"
          className="mb-12 text-center text-4xl font-bold sm:text-5xl py-2 leading-normal bg-clip-text text-transparent bg-gradient-to-r from-[#1CD8D2] via-[#00bf8f] to-[#302b63]"
        >
          Education &amp; Certifications
        </h2>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Education */}
          <div>
            <h3 className="mb-5 flex items-center gap-3 text-2xl font-semibold">
              <FaGraduationCap className="text-[#1CD8D2]" aria-hidden="true" /> Education
            </h3>
            <ul className="space-y-5">
              {education.map((item, i) => (
                <motion.li
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6"
                  {...fadeUp(i)}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h4 className="text-lg font-semibold">{item.title}</h4>
                    <span className="text-sm font-medium text-[#1CD8D2]">{item.period}</span>
                  </div>
                  <p className="mt-1 text-gray-300">{item.institution}</p>
                  <p className="mt-1 text-sm text-gray-400">{item.detail}</p>
                </motion.li>
              ))}
            </ul>

            <h3 className="mb-5 mt-10 flex items-center gap-3 text-2xl font-semibold">
              <FaTrophy className="text-[#1CD8D2]" aria-hidden="true" /> Achievements
            </h3>
            <ul className="space-y-3">
              {achievements.map((a, i) => (
                <motion.li
                  key={a}
                  className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-gray-300"
                  {...fadeUp(i)}
                >
                  {a}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="mb-5 flex items-center gap-3 text-2xl font-semibold">
              <FaCertificate className="text-[#1CD8D2]" aria-hidden="true" /> Certifications
            </h3>
            <ul className="space-y-5">
              {certifications.map((c, i) => (
                <motion.li
                  key={c.title}
                  className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6"
                  {...fadeUp(i)}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1CD8D2]">
                    {c.issuer}
                  </p>
                  <h4 className="mt-1 text-lg font-semibold">{c.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">{c.detail}</p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={c.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-200"
                    >
                      <FaExternalLinkAlt aria-hidden="true" /> View certificate
                      <span className="sr-only"> — {c.title} (PDF, opens in a new tab)</span>
                    </a>
                    {c.verify && (
                      <a
                        href={c.verify}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                      >
                        Verify on {c.issuer}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
