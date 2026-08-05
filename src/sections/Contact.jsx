// Importing React's useState hook for managing component state
import { useState } from "react";

// Importing motion component from Framer Motion for animations
import { motion } from "framer-motion";

// Importing Particles Background (same as Home component)
import ParticlesBackground from "../components/ParticlesBackground.jsx";

// Importing the contact image asset
import Astra from "../assets/Astra.png";

// ---- Zoho Web-to-Lead constants (copied exactly from your Zoho webform, do not modify) ----
const ZOHO_FORM_ACTION = "https://crm.zoho.in/crm/WebToLeadForm";
const RETURN_URL = "https://myportfolio-nd15.onrender.com/#contact";
const XN_QS_JSDP =
  "7f651a12ae07d65632735d7870ec6408d3c47f987348f707126a7f63ca724bba";
const XM_IWT_LD =
  "17686ec4ed973ae4f454570233276b5fa8650d287d90b364d03663a28e1373543c7689d319532c76c9856c1aa6bdf617";
const ACTION_TYPE = "TGVhZHM=";
const IFRAME_NAME = "zoho_hidden_iframe";

export default function Contact() {
  // Fields renamed to match Zoho's exact field names
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    phone: "",
    email: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && value && !/^[0-9+\-\s()]*$/.test(value)) return;

    setFormData((p) => ({ ...p, [name]: value }));

    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  // Mirrors Zoho's own checkMandatory script: Last Name + Company are required
  const validateForm = () => {
    const newErrors = {};

    if (!formData.lastName.trim()) newErrors.lastName = "Fill this field";
    if (!formData.company.trim()) newErrors.company = "Fill this field";

    if (formData.email.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
      if (!emailOk) newErrors.email = "Enter a valid email";
    }

    if (formData.phone.trim()) {
      const phoneOk = /^[0-9+\-\s()]{7,20}$/.test(formData.phone.trim());
      if (!phoneOk) newErrors.phone = "Enter a valid phone";
    }

    setErrors(newErrors);
    return !Object.keys(newErrors).length;
  };

  const handleSubmit = (e) => {
    if (!validateForm()) {
      e.preventDefault();
      return;
    }

    // Let the native form POST happen (targeted at the hidden iframe below),
    // so the page never navigates away. We just optimistically show a
    // success state, since Zoho's response can't be read cross-origin.
    setStatus("sending");

    setTimeout(() => {
      setStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        company: "",
        phone: "",
        email: "",
      });
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="w-full min-h-screen relative bg-black overflow-hidden text-white py-20 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10"
    >
      {/* Particles Background */}
      <ParticlesBackground />

      {/* Contact Section Content */}
      <div className="relative z-10 w-full flex flex-col md:flex-row items-center gap-10">
        {/* Left Animated Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <motion.img
            src={Astra}
            alt="Contact"
            className="w-72 md:w-140 rounded-2xl shadow-lg object-cover"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Right Side Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 bg-white/5 p-8 rounded-2xl shadow-lg border border-white/10"
        >
          <h2 className="text-3xl font-bold mb-6">Let's Work Together</h2>

          <form
            className="flex flex-col gap-5"
            onSubmit={handleSubmit}
            action={ZOHO_FORM_ACTION}
            method="POST"
            acceptCharset="UTF-8"
            target={IFRAME_NAME}
          >
            {/* ---- Zoho hidden/system fields — do not remove or rename ---- */}
            <input type="hidden" name="xnQsjsdp" value={XN_QS_JSDP} />
            <input type="hidden" name="zc_gad" id="zc_gad" value="" />
            <input type="hidden" name="xmIwtLD" value={XM_IWT_LD} />
            <input type="hidden" name="actionType" value={ACTION_TYPE} />
            <input type="hidden" name="returnURL" value={RETURN_URL} />
            <input
              type="text"
              style={{ display: "none" }}
              name="aG9uZXlwb3Q"
              value=""
              readOnly
              tabIndex={-1}
              aria-hidden="true"
            />

            {/* First Name field (optional in Zoho) */}
            <div className="flex flex-col">
              <label className="mb-1">First Name</label>
              <input
                type="text"
                name="First Name"
                placeholder="Your First Name"
                value={formData.firstName}
                onChange={(e) =>
                  handleChange({
                    target: { name: "firstName", value: e.target.value },
                  })
                }
                className="p-3 rounded-md bg-white/10 border border-gray-500 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Last Name field (required by Zoho) */}
            <div className="flex flex-col">
              <label className="mb-1">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="Last Name"
                placeholder="Your Last Name"
                value={formData.lastName}
                onChange={(e) =>
                  handleChange({
                    target: { name: "lastName", value: e.target.value },
                  })
                }
                className={`p-3 rounded-md bg-white/10 border ${
                  errors.lastName ? "border-red-500" : "border-gray-500"
                } text-white focus:outline-none focus:border-blue-500`}
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs">{errors.lastName}</p>
              )}
            </div>

            {/* Company field (required by Zoho) */}
            <div className="flex flex-col">
              <label className="mb-1">
                Company <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="Company"
                placeholder="Your Company / Organization"
                value={formData.company}
                onChange={(e) =>
                  handleChange({
                    target: { name: "company", value: e.target.value },
                  })
                }
                className={`p-3 rounded-md bg-white/10 border ${
                  errors.company ? "border-red-500" : "border-gray-500"
                } text-white focus:outline-none focus:border-blue-500`}
              />
              {errors.company && (
                <p className="text-red-500 text-xs">{errors.company}</p>
              )}
            </div>

            {/* Phone field (optional in Zoho) */}
            <div className="flex flex-col">
              <label className="mb-1">Phone</label>
              <input
                type="text"
                name="Phone"
                placeholder="Your Phone Number"
                value={formData.phone}
                onChange={(e) =>
                  handleChange({
                    target: { name: "phone", value: e.target.value },
                  })
                }
                className={`p-3 rounded-md bg-white/10 border ${
                  errors.phone ? "border-red-500" : "border-gray-500"
                } text-white focus:outline-none focus:border-blue-500`}
              />
              {errors.phone && (
                <p className="text-red-500 text-xs">{errors.phone}</p>
              )}
            </div>

            {/* Email field (optional in Zoho, but validated if filled) */}
            <div className="flex flex-col">
              <label className="mb-1">Email</label>
              <input
                type="text"
                name="Email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) =>
                  handleChange({
                    target: { name: "email", value: e.target.value },
                  })
                }
                className={`p-3 rounded-md bg-white/10 border ${
                  errors.email ? "border-red-500" : "border-gray-500"
                } text-white focus:outline-none focus:border-blue-500`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email}</p>
              )}
            </div>

            {/* Status message */}
            {status && (
              <p
                className={`text-sm ${
                  status === "success"
                    ? "text-green-400"
                    : status === "error"
                    ? "text-red-400"
                    : "text-yellow-400"
                }`}
              >
                {status === "sending"
                  ? "Sending..."
                  : status === "success"
                  ? "Message sent successfully ✅"
                  : "Something went wrong ❌"}
              </p>
            )}

            {/* Submit button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={status === "sending"}
              type="submit"
              className="
                bg-blue-600 
                hover:bg-blue-700 
                disabled:opacity-60 
                text-white 
                py-3 
                rounded-md 
                font-semibold 
                transition
              "
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </motion.button>
          </form>

          {/* Hidden iframe target so the Zoho POST doesn't navigate the page away */}
          <iframe
            name={IFRAME_NAME}
            title="zoho-submit-target"
            style={{ display: "none" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
