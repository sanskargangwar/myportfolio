import { motion } from "framer-motion";
import { FaLinkedinIn, FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa6";
import { socials } from "../data/siteConfig";

const icons = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  instagram: FaInstagram,
  email: FaEnvelope,
};

// Hover/tap glow shared by the hero and the footer.
const glowVariants = {
  initial: { scale: 1, y: 0, filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" },
  hover: {
    scale: 1.2,
    y: -3,
    filter:
      "drop-shadow(0 0 8px rgba(13,88,204,0.9)) drop-shadow(0 0 18px rgba(16,185,129,0.8))",
    transition: { type: "spring", stiffness: 300, damping: 15 },
  },
  tap: { scale: 0.95, y: 0, transition: { duration: 0.08 } },
};

export default function SocialLinks({ className = "" }) {
  return (
    <ul className={`flex gap-5 text-2xl md:text-3xl ${className}`}>
      {socials.map(({ id, label, href }) => {
        const Icon = icons[id];
        const external = !href.startsWith("mailto:");
        return (
          <li key={id}>
            <motion.a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              variants={glowVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              className="inline-flex items-center justify-center text-gray-300"
            >
              <Icon />
            </motion.a>
          </li>
        );
      })}
    </ul>
  );
}
