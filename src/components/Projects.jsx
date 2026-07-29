import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Star, Filter } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projectsData } from "../constants/data";
import { fadeInUp, staggerContainer, staggerItem } from "../animations/variants";
import { useTilt } from "../hooks/usePortfolio";

const FILTERS = ["All", "React", "AI", "Full Stack", "Java", "Python"];

// ── Project Card ─────────────────────────────────────────────────
const ProjectCard = ({ project }) => {
  const tiltRef = useTilt();
  const [hovered, setHovered] = useState(false);

  // Generate placeholder gradient image based on project color
  const gradientStyle = {
    background: `linear-gradient(135deg, ${project.color}40, ${project.color}15, #1e293b)`,
    minHeight: 180,
  };

  return (
    <motion.article
      ref={tiltRef}
      variants={staggerItem}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass-card rounded-2xl overflow-hidden group transition-all duration-300"
      style={{
        border: `1px solid ${hovered ? project.color + "50" : "rgba(99,102,241,0.12)"}`,
        boxShadow: hovered ? `0 20px 60px ${project.color}25` : "none",
      }}
    >
      {/* Project image / gradient */}
      <div className="relative overflow-hidden" style={gradientStyle}>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: hovered ? 1.1 : 1, rotate: hovered ? 5 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-7xl opacity-20 select-none"
          >
            {project.category.includes("AI") ? "🤖" :
             project.category.includes("Java") ? "☕" :
             project.category.includes("Python") ? "🐍" : "🚀"}
          </motion.div>
        </div>

        {/* Category badges */}
        <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
          {project.category.map((cat) => (
            <span
              key={cat}
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{
                background: "rgba(15,23,42,0.8)",
                color: project.color,
                border: `1px solid ${project.color}50`,
                backdropFilter: "blur(10px)",
              }}
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Hover overlay with links */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center gap-4"
              style={{ background: "rgba(15,23,42,0.7)", backdropFilter: "blur(4px)" }}
            >
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View source on GitHub"
                initial={{ scale: 0.8, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                whileHover={{ scale: 1.1 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white"
                style={{ background: "rgba(99,102,241,0.9)" }}
              >
                <FaGithub size={16} /> Code
              </motion.a>
              {project.demo && (
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View live demo"
                  initial={{ scale: 0.8, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white"
                  style={{ background: "rgba(6,182,212,0.9)" }}
                >
                  <ExternalLink size={16} /> Demo
                </motion.a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Features */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {project.features.map((feat) => (
              <span
                key={feat}
                className="text-xs px-2 py-1 rounded-lg flex items-center gap-1"
                style={{
                  background: "rgba(99,102,241,0.08)",
                  color: "#94a3b8",
                  border: "1px solid rgba(99,102,241,0.1)",
                }}
              >
                <Star size={10} style={{ color: "#f59e0b" }} />
                {feat}
              </span>
            ))}
          </div>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
          {project.technologies.map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

// ── Projects Section ──────────────────────────────────────────────
const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? projectsData
    : projectsData.filter((p) => p.category.includes(activeFilter));

  return (
    <section id="projects" className="section" style={{ background: "linear-gradient(to bottom, #1e293b, #0f172a)" }}>
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center text-sm font-semibold tracking-widest uppercase mb-3"
          style={{ color: "#818cf8" }}
        >
          My Work
        </motion.p>
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="section-title gradient-text text-center mb-4"
        >
          Featured Projects
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="section-subtitle"
        >
          A showcase of what I&apos;ve built with passion and precision
        </motion.p>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <Filter size={16} className="text-slate-500 self-center" />
          {FILTERS.map((f) => (
            <motion.button
              key={f}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(f)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                background: activeFilter === f
                  ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                  : "rgba(30,41,59,0.6)",
                color: activeFilter === f ? "#fff" : "#94a3b8",
                border: activeFilter === f
                  ? "none"
                  : "1px solid rgba(255,255,255,0.07)",
                boxShadow: activeFilter === f
                  ? "0 4px 20px rgba(99,102,241,0.4)"
                  : "none",
              }}
            >
              {f}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-slate-400 mb-6">Want to see more of my work?</p>
          <motion.a
            href="https://github.com/Ranjith-2006"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              boxShadow: "0 8px 25px rgba(99,102,241,0.4)",
              color: "white",
            }}
          >
            <FaGithub size={20} />
            View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
