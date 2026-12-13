import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import avatar from "../assets/avatar.webp";
import ParticleBackground from "../components/ParticlesBackground";
import SocialLinks from "../components/SocialLinks";
import useMediaQuery from "../hooks/useMediaQuery";
import { profile } from "../data/siteConfig";

const roles = profile.roles;

const Home = React.forwardRef(function Home({ introDone = true }, ref) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  // The avatar is only shown from the lg breakpoint, so don't download it below that.
  const showAvatar = useMediaQuery("(min-width: 1024px)");

  // Hero content stays hidden until the intro overlay has finished.
  const reveal = introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 };

  // typing effect logic
  useEffect(() => {
    const current = roles[index];
    let pause;
    const timeout = setTimeout(() => {
      if (!deleting && subIndex < current.length) setSubIndex((v) => v + 1);
      else if (!deleting && subIndex === current.length)
        pause = setTimeout(() => setDeleting(true), 1200);
      else if (deleting && subIndex > 0) setSubIndex((v) => v - 1);
      else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((p) => (p + 1) % roles.length);
      }
    }, deleting ? 40 : 60);
    return () => {
      clearTimeout(timeout);
      clearTimeout(pause);
    };
  }, [subIndex, deleting, index]);

  return (
    <section
      ref={ref}
      id="home"
      className="h-[100svh] min-h-[640px] w-full relative overflow-hidden bg-black"
    >
      <ParticleBackground />

      {/* gradient blobs */}
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="absolute -top-32 -left-32
          w-[70vw] sm:w-[50vw] md:w-[40vw]
          h-[70vw] sm:h-[50vw] md:h-[40vw]
          max-w-[500px] max-h-[500px]
          rounded-full
          bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1CD8D2]
          opacity-30 sm:opacity-20 md:opacity-10
          blur-[100px] sm:blur-[130px] md:blur-[150px]
          animate-pulse"
        />
        <div
          className="absolute bottom-0 right-0
          w-[70vw] sm:w-[50vw] md:w-[40vw]
          h-[70vw] sm:h-[50vw] md:h-[40vw]
          max-w-[500px] max-h-[500px]
          rounded-full
          bg-gradient-to-r from-[#1CD8D2] via-[#00bf8f] to-[#302b63]
          opacity-40 sm:opacity-30
          blur-[100px] sm:blur-[130px] md:blur-[150px]
          animate-pulse"
        />
      </div>

      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2">
        {/* left */}
        <motion.div
          className="flex flex-col justify-center h-full text-center lg:text-left relative"
          initial={{ opacity: 0, y: 120 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 120 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="w-full lg:pr-24 mx-auto max-w-[48rem]">
            {/* typing text */}
            <motion.div
              className="mb-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-wide min-h-[1.6em]"
              initial={{ opacity: 0, y: 20 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              aria-label={profile.role}
            >
              <span aria-hidden="true">{roles[index].substring(0, subIndex)}</span>
              <span
                aria-hidden="true"
                className="inline-block w-[2px] ml-1 bg-white animate-pulse align-middle"
                style={{ height: "1em" }}
              />
            </motion.div>

            {/* name */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text
              bg-gradient-to-r from-[#1CD8D2] via-[#00bf8f] to-[#302b63] drop-shadow-lg"
              initial={{ opacity: 0, y: 40 }}
              animate={reveal}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Hello, I&apos;m
              <br />
              <span className="text-white font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl lg:whitespace-nowrap">
                {profile.name}
              </span>
            </motion.h1>

            {/* description */}
            <motion.p
              className="mt-6 text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 40 }}
              animate={reveal}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              {profile.tagline}
            </motion.p>

            {/* buttons */}
            <motion.div
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6"
              initial={{ opacity: 0, y: 40 }}
              animate={reveal}
              transition={{ delay: 1.1, duration: 0.8 }}
            >
              <a
                href="#projects"
                className="px-6 py-3 rounded-full text-lg font-medium text-white
                bg-gradient-to-r from-[#1CD8D2] via-[#00bf8f] to-[#302b63]
                shadow-lg hover:scale-105 transition-all"
              >
                View My Work
              </a>
              <a
                href={profile.resume.href}
                download={profile.resume.filename}
                className="px-6 py-3 rounded-full text-lg font-medium text-black bg-white
                hover:bg-gray-200 shadow-lg hover:scale-105 transition-all"
              >
                My Resume
              </a>
            </motion.div>

            {/* socials */}
            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 40 }}
              animate={reveal}
              transition={{ delay: 1.4, duration: 0.8 }}
            >
              <SocialLinks className="justify-center lg:justify-start" />
            </motion.div>
          </div>
        </motion.div>

        {/* right */}
        {showAvatar && (
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 100 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
            transition={{ delay: 0.7, duration: 1 }}
          >
            <div
              className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
              style={{
                right: "10px",
                width: "min(22vw, 410px)",
                height: "min(40vw, 760px)",
                borderRadius: "50%",
                filter: "blur(38px)",
                opacity: 0.32,
                background:
                  "conic-gradient(from 0deg, #1CD8D2, #00bf8f, #302b63, #1CD8D2)",
              }}
            />
            <motion.img
              src={avatar}
              alt={`Illustrated avatar of ${profile.name}`}
              width={1000}
              height={1500}
              className="absolute top-1/2 -translate-y-1/2 object-contain select-none pointer-events-none"
              style={{ right: "-30px", width: "min(45vw, 780px)", maxHeight: "90vh" }}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={introDone ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.95 }}
              transition={{ delay: 1, duration: 1 }}
            />
          </motion.div>
        )}
      </div>
    </section>
  );
});

export default Home;
