import { motion } from "framer-motion";
import SocialLinks from "../components/SocialLinks";
import { profile, navItems } from "../data/siteConfig";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-black">
      {/* Background neon gradient effects */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_70%_35%,rgba(13,88,204,0.35),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_30%_70%,rgba(16,185,129,0.30),transparent_70%)]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-10 py-16 md:py-20 flex flex-col items-center text-center space-y-6"
      >
        {/* Brand name (the page's single <h1> lives in the hero) */}
        <p
          className="font-bangers font-semibold leading-none text-white text-center select-none"
          style={{
            fontSize: "clamp(2.25rem, 8vw, 6rem)",
            letterSpacing: "0.02em",
            lineHeight: 0.9,
            textShadow: "0 2px 18px rgba(0,0,0,0.45)",
          }}
        >
          {profile.name}
        </p>

        <div className="h-[3px] w-24 md:w-32 rounded-full bg-gradient-to-r from-[#0D58CC] via-cyan-300 to-emerald-400" />

        <SocialLinks className="justify-center" />

        <nav aria-label="Footer" className="text-sm text-gray-300">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navItems.map(({ label, id }) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-white transition-colors">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resume.href}
                download={profile.resume.filename}
                className="hover:text-white transition-colors"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>

        <p className="text-gray-300 italic max-w-xl">
          “Success is when preparation meets opportunity.”
        </p>

        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
