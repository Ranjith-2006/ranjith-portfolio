import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "../constants/data";
import { fadeInUp, fadeInLeft, fadeInRight } from "../animations/variants";

// ─── EmailJS config ──────────────────────────────────────────────
// Replace these with your actual EmailJS credentials
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

// ── Contact info items ────────────────────────────────────────────
const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "#6366f1",
  },
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    color: "#8b5cf6",
  },
  {
    icon: MapPin,
    label: "Location",
    value: personalInfo.location,
    href: null,
    color: "#06b6d4",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Connect with me",
    href: personalInfo.linkedin,
    color: "#0077B5",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "Follow my work",
    href: personalInfo.github,
    color: "#a5b4fc",
  },
];

const InputField = ({ label, id, type = "text", value, onChange, placeholder, required, rows }) => {
  const baseStyle = {
    background: "rgba(30,41,59,0.6)",
    border: "1px solid rgba(99,102,241,0.2)",
    color: "#f1f5f9",
    borderRadius: "12px",
    padding: rows ? "16px" : "14px 16px",
    width: "100%",
    outline: "none",
    transition: "all 0.2s ease",
    fontSize: "14px",
    resize: rows ? "vertical" : undefined,
    minHeight: rows ? `${rows * 24}px` : undefined,
    fontFamily: "inherit",
  };

  const props = {
    id,
    name: id,
    value,
    onChange,
    placeholder,
    required,
    style: baseStyle,
    onFocus: (e) => {
      e.target.style.borderColor = "rgba(99,102,241,0.6)";
      e.target.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.1)";
    },
    onBlur: (e) => {
      e.target.style.borderColor = "rgba(99,102,241,0.2)";
      e.target.style.boxShadow = "none";
    },
  };

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-2">
        {label} {required && <span className="text-indigo-400">*</span>}
      </label>
      {rows ? (
        <textarea {...props} rows={rows} />
      ) : (
        <input {...props} type={type} />
      )}
    </div>
  );
};

const ContactForm = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      toast.success("Message sent successfully! I'll get back to you soon. 🎉", {
        duration: 5000,
        style: {
          background: "rgba(30,41,59,0.95)",
          color: "#f1f5f9",
          border: "1px solid rgba(99,102,241,0.3)",
          borderRadius: "12px",
        },
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Oops! Something went wrong. Please try again or email me directly.", {
        duration: 5000,
        style: {
          background: "rgba(30,41,59,0.95)",
          color: "#f1f5f9",
          border: "1px solid rgba(239,68,68,0.3)",
          borderRadius: "12px",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      ref={formRef}
      variants={fadeInRight}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="glass-card rounded-2xl p-8 space-y-6"
      noValidate
    >
      <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
      <p className="text-slate-400 text-sm mb-6">
        I typically reply within 24 hours. Let&apos;s build something great together!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <InputField
          label="Your Name" id="name" value={form.name}
          onChange={handleChange} placeholder="John Doe" required
        />
        <InputField
          label="Email Address" id="email" type="email" value={form.email}
          onChange={handleChange} placeholder="john@example.com" required
        />
      </div>

      <InputField
        label="Subject" id="subject" value={form.subject}
        onChange={handleChange} placeholder="Project Collaboration / Internship / etc." required
      />

      <InputField
        label="Message" id="message" value={form.message}
        onChange={handleChange} placeholder="Tell me about your project or opportunity..." required rows={6}
      />

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: loading ? 1 : 1.02, y: loading ? 0 : -2 }}
        whileTap={{ scale: loading ? 1 : 0.97 }}
        className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold text-white transition-all"
        style={{
          background: loading
            ? "rgba(99,102,241,0.4)"
            : "linear-gradient(135deg, #6366f1, #8b5cf6)",
          boxShadow: loading ? "none" : "0 8px 25px rgba(99,102,241,0.4)",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? (
          <>
            <Loader2 size={20} className="animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send size={18} /> Send Message
          </>
        )}
      </motion.button>
    </motion.form>
  );
};

const Contact = () => (
  <section
    id="contact"
    className="section"
    style={{ background: "linear-gradient(to bottom, #1e293b, #0f172a)" }}
  >
    <div className="container mx-auto px-6">
      {/* Header */}
      <motion.p
        variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="text-center text-sm font-semibold tracking-widest uppercase mb-3"
        style={{ color: "#818cf8" }}
      >Get In Touch</motion.p>
      <motion.h2
        variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="section-title gradient-text text-center mb-4"
      >Contact Me</motion.h2>
      <motion.p
        variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="section-subtitle"
      >Have a project in mind or want to discuss an opportunity? Let&apos;s talk!</motion.p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Contact info */}
        <motion.div
          variants={fadeInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="glass-card rounded-2xl p-8 mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">Let&apos;s Connect!</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Whether you have a project idea, want to collaborate, or are looking for a dedicated 
              developer — I&apos;m always excited to hear from you. Drop me a message and I&apos;ll 
              get back to you as soon as possible.
            </p>
          </div>

          <div className="space-y-4">
            {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
              <motion.div
                key={label}
                whileHover={{ x: 6, scale: 1.01 }}
                className="flex items-center gap-4 rounded-xl p-4 transition-all cursor-pointer"
                style={{
                  background: "rgba(30,41,59,0.4)",
                  border: "1px solid rgba(99,102,241,0.1)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium mb-0.5">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-sm text-slate-200 hover:text-indigo-300 transition-colors font-medium"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-slate-200 font-medium">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Availability badge */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-4 rounded-2xl p-5"
            style={{
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.25)",
            }}
          >
            <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
            <div>
              <p className="font-bold text-green-400 text-sm">Currently Available</p>
              <p className="text-slate-500 text-xs mt-0.5">
                Open to internships, full-time roles &amp; freelance projects
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Contact form */}
        <ContactForm />
      </div>
    </div>
  </section>
);

export default Contact;
