import { motion } from "framer-motion";
import { Mail, Heart, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa6";
import { navLinks, personalInfo } from "../constants/data";

const socials = [
  { icon: FaGithub, href: personalInfo.github, label: "GitHub" },
  { icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: FaTwitter, href: personalInfo.twitter, label: "Twitter" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer
      className="relative pt-16 pb-8"
      style={{ background: "#080f1e", borderTop: "1px solid rgba(99,102,241,0.12)" }}
    >
      {/* Gradient accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #6366f1, #8b5cf6, transparent)" }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-3xl font-black gradient-text mb-4 inline-block cursor-pointer"
              onClick={scrollToTop}
            >
              &lt;YN /&gt;
            </motion.div>
            <p className="text-slate-500 text-sm leading-relaxed mb-5 max-w-xs">
              Crafting digital experiences with clean code, modern design, and a passion for building things that matter.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                  style={{
                    background: "rgba(99,102,241,0.1)",
                    border: "1px solid rgba(99,102,241,0.2)",
                    color: "#818cf8",
                  }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Navigation</h4>
            <nav className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-slate-500 text-sm hover:text-indigo-400 transition-colors py-1"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact quick info */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Contact</h4>
            <div className="space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-slate-500 text-sm hover:text-indigo-400 transition-colors"
              >
                <Mail size={14} /> {personalInfo.email}
              </a>
              <p className="text-slate-500 text-sm">{personalInfo.location}</p>
              <div className="flex items-center gap-2 mt-4">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-medium">Available for opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="mb-6 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.2), transparent)" }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs text-center">
            © {new Date().getFullYear()} {personalInfo.name}. Built with{" "}
            <Heart size={12} className="inline text-red-400" fill="currentColor" />{" "}
            using React, Vite &amp; Tailwind CSS.
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-xs font-medium transition-all"
            style={{ color: "#818cf8" }}
            aria-label="Back to top"
          >
            <ArrowUp size={14} /> Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
