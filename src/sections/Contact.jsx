import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedinIn, FaGithub } from "react-icons/fa6";
import ParticlesBackground from "../components/ParticlesBackground.jsx";
import Astra from "../assets/astra.webp";
import { profile, socials } from "../data/siteConfig";

// EmailJS credentials come from the environment (see .env.example).
// If they're not set, the form falls back to opening the visitor's email app.
const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const emailjsConfigured = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: "", email: "", message: "" };

const fieldClass = (hasError) =>
  `p-3 rounded-md bg-white/10 border ${
    hasError ? "border-red-500" : "border-gray-500"
  } text-white placeholder:text-gray-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1CD8D2] focus:border-[#1CD8D2]`;

const messages = {
  sending: { text: "Sending…", tone: "text-yellow-400" },
  success: { text: "Thanks! Your message was sent — I'll get back to you soon.", tone: "text-green-400" },
  mailto: {
    text: "Your email app should open with the message ready to send. If it didn't, email me directly at the address below.",
    tone: "text-green-400",
  },
  error: {
    text: `Something went wrong sending your message. Please email me directly at ${profile.email}.`,
    tone: "text-red-400",
  },
};

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = "Please enter your name";
    if (!formData.email.trim()) next.email = "Please enter your email";
    else if (!EMAIL_RE.test(formData.email.trim())) next.email = "Enter a valid email address";
    if (!formData.message.trim()) next.message = "Please write a message";
    setErrors(next);
    return !Object.keys(next).length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!validate()) return;

    // Honeypot: real visitors never fill this in.
    if (e.currentTarget.elements.website?.value) {
      setStatus("success");
      setFormData(EMPTY);
      return;
    }

    const { name, email, message } = formData;

    if (!emailjsConfigured) {
      const subject = encodeURIComponent(`Portfolio message from ${name.trim()}`);
      const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${email.trim()})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      // Loaded on demand so the EmailJS SDK isn't in the initial bundle.
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: name.trim(),
          reply_to: email.trim(),
          message: message.trim(),
          to_name: profile.name,
        },
        { publicKey: EMAILJS.publicKey }
      );
      setStatus("success");
      setFormData(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  const feedback = messages[status];
  const linkedin = socials.find((s) => s.id === "linkedin");
  const github = socials.find((s) => s.id === "github");

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full min-h-screen relative bg-black overflow-hidden text-white py-20 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10"
    >
      <ParticlesBackground />

      <div className="relative z-10 w-full flex flex-col md:flex-row items-center gap-10">
        {/* Left: image + direct contact details */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 flex flex-col items-center gap-8"
        >
          <motion.img
            src={Astra}
            alt=""
            width={1000}
            height={1000}
            loading="lazy"
            decoding="async"
            className="w-72 md:w-[28rem] rounded-2xl shadow-lg object-cover"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />

          <ul className="flex flex-col items-center gap-3 text-gray-200">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 hover:text-[#1CD8D2] transition-colors"
              >
                <FaEnvelope aria-hidden="true" /> {profile.email}
              </a>
            </li>
            <li className="flex gap-6">
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#1CD8D2] transition-colors"
              >
                <FaLinkedinIn aria-hidden="true" /> LinkedIn
              </a>
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#1CD8D2] transition-colors"
              >
                <FaGithub aria-hidden="true" /> GitHub
              </a>
            </li>
          </ul>
        </motion.div>

        {/* Right: contact form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 bg-white/5 p-8 rounded-2xl shadow-lg border border-white/10"
        >
          <h2 id="contact-heading" className="text-3xl font-bold mb-2">
            Let&apos;s Work Together
          </h2>
          <p className="mb-6 text-gray-300">
            Have a role, project or idea in mind? Send me a message and I&apos;ll reply by email.
          </p>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
            {/* Honeypot field — hidden from people, tempting to bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex flex-col">
              <label htmlFor="contact-name" className="mb-1">
                Name <span className="text-red-400" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                className={fieldClass(errors.name)}
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1 text-xs text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor="contact-email" className="mb-1">
                Email <span className="text-red-400" aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                className={fieldClass(errors.email)}
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1 text-xs text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor="contact-message" className="mb-1">
                Message <span className="text-red-400" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="How can I help?"
                value={formData.message}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={`${fieldClass(errors.message)} resize-y`}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1 text-xs text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Always rendered so screen readers announce changes */}
            <p role="status" aria-live="polite" className={`text-sm ${feedback ? feedback.tone : ""}`}>
              {feedback?.text}
            </p>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={status === "sending"}
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3 rounded-md font-semibold transition focus-visible:ring-2 focus-visible:ring-[#1CD8D2] focus:outline-none"
            >
              {status === "sending" ? "Sending…" : "Send Message"}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
