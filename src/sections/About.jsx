import { motion } from "framer-motion";
import p from "../assets/p.webp";
import { profile } from "../data/siteConfig";

const stats = [
  { label: "Based in", value: "Gurugram, India" },
  { label: "Specialty", value: "Full Stack & AI" },
  { label: "Education", value: "B.Tech CSE, 2026" },
];

export default function About() {
  return (
    <section
      id="about"
      className="w-full flex items-center justify-center relative bg-black text-white overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-10 -left-10 w-[360px] h-[360px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1CD8D2] opacity-20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-10 w-[420px] h-[420px] rounded-full bg-gradient-to-r from-[#1CD8D2] via-[#00bf8f] to-[#302b63] opacity-15 blur-[140px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-20 w-[220px] h-[220px] rounded-full bg-gradient-to-r from-[#00bf8f] to-[#1CD8D2] opacity-10 blur-[100px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 lg:px-12 pt-20 pb-8 flex flex-col gap-12">
        <motion.div
          className="flex flex-col md:flex-row items-center gap-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          {/* Avatar */}
          <motion.div
            className="shrink-0 w-[160px] h-[160px] md:w-[200px] md:h-[200px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#1CD8D2]/20 to-[#302b63]/20 border border-[#1CD8D2]/25"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          >
            <img
              src={p}
              alt={`${profile.name} profile`}
              width={480}
              height={468}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="min-w-0 flex-1 flex flex-col justify-center text-center md:text-left">
            <h2
              id="about-heading"
              className="text-3xl sm:text-5xl font-extrabold tracking-tight py-2 leading-normal bg-clip-text text-transparent bg-gradient-to-r from-[#1CD8D2] via-[#00bf8f] to-[#302b63]"
            >
              {profile.name}
            </h2>

            <p className="mt-2 text-lg sm:text-xl text-white/90 font-semibold">
              {profile.role}
            </p>

            <p className="mt-4 text-gray-300 leading-relaxed text-base sm:text-lg max-w-3xl">
              {profile.summary}
            </p>

            {/* Stats */}
            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl">
              {stats.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * i }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <dt className="text-sm text-gray-400">{item.label}</dt>
                  <dd className="text-base font-semibold text-white">{item.value}</dd>
                </motion.div>
              ))}
            </dl>

            {/* Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-lg bg-white text-black font-semibold px-5 py-3 hover:bg-gray-200 transition"
              >
                View Projects
              </a>
              <a
                href={profile.resume.href}
                download={profile.resume.filename}
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white px-5 py-3 hover:bg-white/20 transition"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white px-5 py-3 hover:bg-white/20 transition"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
