import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import useMediaQuery from "../hooks/useMediaQuery";
import { navItems } from "../data/siteConfig";

export default function OverlayMenu({ isOpen, onClose }) {
  // Pick clip origin based on screen width (lg breakpoint)
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const origin = isMobile ? "95% 8%" : "50% 8%";
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  // While open: lock page scroll, close on Escape, keep Tab focus inside the dialog,
  // and give focus back to whatever opened the menu when it closes.
  useEffect(() => {
    if (!isOpen) return;

    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll("a[href], button:not([disabled])");
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 flex items-center justify-center z-[60]"
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ backgroundColor: "rgba(0,0,0,0.95)" }}
        >
          <button
            ref={closeRef}
            onClick={onClose}
            className="absolute top-6 right-6 text-white text-3xl rounded focus-visible:ring-2 focus-visible:ring-[#1CD8D2] focus:outline-none"
            aria-label="Close menu"
          >
            <FiX />
          </button>

          <ul className="space-y-6 text-center">
            {navItems.map(({ label, id }, index) => (
              <motion.li
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <a
                  href={`#${id}`}
                  onClick={onClose}
                  className="text-4xl text-white font-semibold hover:text-pink-400 transition-colors duration-300"
                >
                  {label}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
