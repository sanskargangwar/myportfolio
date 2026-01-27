import React from "react";
import { motion, AnimatePresence } from "framer-motion";

// Images
import img1 from "../assets/img1.JPG";
import img2 from "../assets/img2.JPG";
import img3 from "../assets/img3.JPG";
import photo1 from "../assets/photo1.JPG";
import photo2 from "../assets/photo2.PNG";
import photo3 from "../assets/photo3.png";

const MH3 = motion.h3;

// 🔹 Detect mobile screen
const useIsMobile = (query = "(max-width: 639px)") => {
  const [isMobile, setIsMobile] = React.useState(
    typeof window !== "undefined" && window.matchMedia(query).matches
  );

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const handler = (e) => setIsMobile(e.matches);
    mql.addEventListener("change", handler);
    setIsMobile(mql.matches);
    return () => mql.removeEventListener("change", handler);
  }, [query]);

  return isMobile;
};

export default function Projects() {
  const isMobile = useIsMobile();

  // 🔹 Projects data
  const projects = React.useMemo(
    () => [
      {
        title: "BUY SOME",
        link: "https://github.com/sanskargangwar/AI-Ecommerce",
        bgColor: "#0d4d3d",
        image: isMobile ? photo1 : img1,
      },
      {
        title: "JobX",
        link: "https://github.com/sanskargangwar/Jobx",
        bgColor: "#3884d3",
        image: isMobile ? photo2 : img2,
      },
      {
        title: "CodeBot",
        link: "https://github.com/sanskargangwar/codebot",
        bgColor: "#dc9317",
        image: isMobile ? photo3 : img3,
      },
    ],
    [isMobile]
  );

  const [activeIndex, setActiveIndex] = React.useState(0);

  // 🔁 AUTO ROTATE EVERY 3 SECONDS
  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [projects.length]);

  const activeProject = projects[activeIndex];

  return (
    <section
      id="projects"
      className="relative h-screen flex items-center justify-center text-white transition-colors duration-500"
      style={{ backgroundColor: activeProject.bgColor }}
    >
      <div className="w-full h-full flex flex-col items-center justify-center relative">

        {/* Title */}
        <h2 className="text-3xl font-semibold mb-6">My Work</h2>

        {/* Project Area */}
        <div className="relative w-full flex-1 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute w-[85%] max-w-[1200px]"
            >
              {/* Title */}
              <MH3
                className="text-center text-[clamp(2rem,6vw,5rem)] font-bangers italic mb-6"
              >
                {activeProject.title}
              </MH3>

              {/* Image */}
              <div className="relative overflow-hidden rounded-xl shadow-2xl h-[62vh] sm:h-[66vh] bg-black/20">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Button */}
        <div className="absolute bottom-10">
          <a
            href={activeProject.link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 font-semibold rounded-lg bg-white text-black hover:bg-gray-200 transition"
          >
            View Project
          </a>
        </div>
      </div>
    </section>
  );
}
