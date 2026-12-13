import { FaJava } from "react-icons/fa";
import {
  SiJavascript,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiRedux,
  SiDocker,
  SiCypress,
  SiOllama,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiPandas,
  SiScikitlearn,
  SiGit,
  SiPostman,
} from "react-icons/si";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { skillGroups } from "../data/content";

const marqueeSkills = [
  { Icon: SiJavascript, name: "JavaScript" },
  { Icon: SiPython, name: "Python" },
  { Icon: FaJava, name: "Java" },
  { Icon: SiReact, name: "React" },
  { Icon: SiTailwindcss, name: "Tailwind CSS" },
  { Icon: SiRedux, name: "Redux" },
  { Icon: SiNodedotjs, name: "Node.js" },
  { Icon: SiExpress, name: "Express.js" },
  { Icon: SiPostgresql, name: "PostgreSQL" },
  { Icon: SiMongodb, name: "MongoDB" },
  { Icon: SiMysql, name: "MySQL" },
  { Icon: SiPandas, name: "Pandas" },
  { Icon: SiScikitlearn, name: "scikit-learn" },
  { Icon: SiOllama, name: "Ollama" },
  { Icon: SiGit, name: "Git" },
  { Icon: SiDocker, name: "Docker" },
  { Icon: SiPostman, name: "Postman" },
  { Icon: SiCypress, name: "Cypress" },
];

const SPEED = 80; // px per second

export default function Skills() {
  const reduceMotion = useReducedMotion();
  const [dir, setDir] = useState(-1);
  const [active, setActive] = useState(false);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const touchY = useRef(null);
  const x = useMotionValue(0);

  // Only animate while the section is on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll direction reverses the marquee while the section is visible.
  useEffect(() => {
    if (!active) return;

    const onWheel = (e) => setDir(e.deltaY > 0 ? -1 : 1);
    const onTouchStart = (e) => (touchY.current = e.touches[0].clientY);
    const onTouchMove = (e) => {
      if (touchY.current == null) return;
      const delta = e.touches[0].clientY - touchY.current;
      setDir(delta > 0 ? 1 : -1);
      touchY.current = e.touches[0].clientY;
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [active]);

  useEffect(() => {
    if (!active || reduceMotion) return;
    let id;
    let last = performance.now();

    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      let next = x.get() + SPEED * dir * dt;
      const loop = (trackRef.current?.scrollWidth || 0) / 2;

      if (loop) {
        if (next <= -loop) next += loop;
        if (next >= 0) next -= loop;
      }
      x.set(next);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active, dir, x, reduceMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="w-full pt-8 pb-20 flex flex-col items-center justify-center relative bg-black text-white overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[120px] animate-pulse" />
      </div>

      <motion.h2
        id="skills-heading"
        className="text-4xl sm:text-5xl font-bold py-2 leading-normal bg-clip-text text-transparent bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] z-10"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        My Skills
      </motion.h2>
      <motion.p
        className="mt-2 mb-10 text-white/90 text-base sm:text-lg z-10 px-6 text-center"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Full stack engineering across React, Node.js, Python and SQL
      </motion.p>

      {/* Marquee (decorative — the full list is in the groups below) */}
      <div className="relative w-full overflow-hidden z-10" aria-hidden="true">
        <motion.div
          ref={trackRef}
          className="flex gap-10 text-6xl text-[#1cd8d2]"
          style={{ x, whiteSpace: "nowrap", willChange: "transform" }}
        >
          {[...marqueeSkills, ...marqueeSkills].map((skill, i) => {
            const Icon = skill.Icon;
            return (
              <div key={i} className="flex flex-col items-center gap-2 min-w-[120px]" title={skill.name}>
                <span className="hover:scale-125 transition-transform duration-300">
                  <Icon />
                </span>
                <p className="text-sm">{skill.name}</p>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Full skill list, grouped as in the resume */}
      <div className="relative z-10 mt-14 w-full max-w-6xl px-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.05 * i }}
          >
            <h3 className="text-lg font-semibold text-[#1cd8d2]">{group.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-sm text-gray-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
