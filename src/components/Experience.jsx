import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, ChevronDown } from "lucide-react";
import { experienceData } from "../constants/data";
import { fadeInUp, staggerContainer, staggerItem } from "../animations/variants";

const typeColors = {
  internship: { bg: "rgba(99,102,241,0.15)", text: "#818cf8", border: "rgba(99,102,241,0.3)" },
  training: { bg: "rgba(139,92,246,0.15)", text: "#a78bfa", border: "rgba(139,92,246,0.3)" },
  hackathon: { bg: "rgba(245,158,11,0.15)", text: "#fbbf24", border: "rgba(245,158,11,0.3)" },
  workshop: { bg: "rgba(6,182,212,0.15)", text: "#22d3ee", border: "rgba(6,182,212,0.3)" },
};

const typeLabels = {
  internship: "Internship",
  training: "Training",
  hackathon: "Hackathon",
  workshop: "Workshop",
};

const TimelineItem = ({ exp, index, isLast }) => {
  const [expanded, setExpanded] = useState(false);
  const colors = typeColors[exp.type] || typeColors.internship;
  const isEven = index % 2 === 0;

  return (
    <div className={`flex gap-0 ${isEven ? "flex-row" : "flex-row-reverse"} items-start mb-8 relative`}>
      {/* Content card */}
      <motion.div
        variants={isEven ? { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: index * 0.15 } } }
                       : { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: index * 0.15 } } }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-5/12 glass-card rounded-2xl p-6 cursor-pointer"
        style={{ border: `1px solid ${colors.border}` }}
        onClick={() => setExpanded(!expanded)}
        role="button"
        aria-expanded={expanded}
      >
        {/* Type badge */}
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full mb-3 inline-block"
          style={{ background: colors.bg, color: colors.text, border: `1px solid ${colors.border}` }}
        >
          {typeLabels[exp.type]}
        </span>

        <h3 className="text-lg font-bold text-white mb-1">{exp.title}</h3>
        <p className="font-semibold text-sm mb-3" style={{ color: colors.text }}>{exp.company}</p>

        <div className="flex flex-wrap gap-3 text-xs text-slate-500 mb-4">
          <span className="flex items-center gap-1">
            <Calendar size={12} /> {exp.duration}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={12} /> {exp.location}
          </span>
        </div>

        <p className="text-slate-400 text-sm leading-relaxed mb-3">{exp.description}</p>

        {/* Expand button */}
        <div className="flex items-center gap-2 text-xs font-medium" style={{ color: colors.text }}>
          <span>{expanded ? "Show less" : "View details"}</span>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={14} />
          </motion.div>
        </div>

        {/* Expanded points */}
        <AnimatePresence>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 space-y-2 overflow-hidden"
            >
              {exp.points.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-2 text-sm text-slate-300"
                >
                  <span className="mt-1 text-xs flex-shrink-0" style={{ color: colors.text }}>▸</span>
                  {point}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Center: Timeline dot */}
      <div className="w-2/12 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15, type: "spring", stiffness: 300 }}
          className="relative z-10"
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${exp.color}30, ${exp.color}15)`,
              border: `2px solid ${exp.color}60`,
              boxShadow: `0 0 20px ${exp.color}40`,
            }}
          >
            {exp.icon}
          </div>
        </motion.div>
        {!isLast && (
          <div
            className="w-0.5 mt-2 flex-1"
            style={{
              background: `linear-gradient(to bottom, ${exp.color}60, transparent)`,
              minHeight: "60px",
            }}
          />
        )}
      </div>

      {/* Spacer */}
      <div className="w-5/12" />
    </div>
  );
};

// Mobile layout: simple vertical timeline
const MobileTimelineItem = ({ exp, index }) => {
  const [expanded, setExpanded] = useState(false);
  const colors = typeColors[exp.type] || typeColors.internship;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="flex gap-4"
    >
      {/* Left: line + dot */}
      <div className="flex flex-col items-center">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
          style={{
            background: `${exp.color}20`,
            border: `2px solid ${exp.color}50`,
          }}
        >
          {exp.icon}
        </div>
        {index < experienceData.length - 1 && (
          <div
            className="w-0.5 flex-1 mt-2"
            style={{ background: `linear-gradient(to bottom, ${exp.color}50, transparent)`, minHeight: 40 }}
          />
        )}
      </div>

      {/* Right: card */}
      <div
        className="glass-card rounded-2xl p-5 flex-1 mb-6 cursor-pointer"
        style={{ border: `1px solid ${colors.border}` }}
        onClick={() => setExpanded(!expanded)}
      >
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full mb-3 inline-block"
          style={{ background: colors.bg, color: colors.text }}
        >
          {typeLabels[exp.type]}
        </span>
        <h3 className="font-bold text-white mb-1">{exp.title}</h3>
        <p className="text-sm font-medium mb-2" style={{ color: colors.text }}>{exp.company}</p>
        <p className="text-xs text-slate-500 mb-3">{exp.duration} · {exp.location}</p>
        <p className="text-slate-400 text-sm leading-relaxed">{exp.description}</p>

        <AnimatePresence>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 space-y-2 overflow-hidden"
            >
              {exp.points.map((p, i) => (
                <li key={i} className="flex gap-2 text-sm text-slate-300">
                  <span style={{ color: colors.text }}>▸</span> {p}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const Experience = () => (
  <section id="experience" className="section" style={{ background: "#0f172a" }}>
    <div className="container mx-auto px-6">
      <motion.p
        variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="text-center text-sm font-semibold tracking-widest uppercase mb-3"
        style={{ color: "#818cf8" }}
      >My Journey</motion.p>
      <motion.h2
        variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="section-title gradient-text text-center mb-4"
      >Experience &amp; Activities</motion.h2>
      <motion.p
        variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="section-subtitle"
      >Milestones that shaped my professional journey</motion.p>

      {/* Desktop timeline */}
      <div className="hidden md:block relative">
        {/* Center vertical line */}
        <div
          className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
          style={{ background: "linear-gradient(to bottom, #6366f1, #8b5cf6, transparent)" }}
          aria-hidden="true"
        />
        {experienceData.map((exp, i) => (
          <TimelineItem key={exp.id} exp={exp} index={i} isLast={i === experienceData.length - 1} />
        ))}
      </div>

      {/* Mobile timeline */}
      <div className="md:hidden">
        {experienceData.map((exp, i) => (
          <MobileTimelineItem key={exp.id} exp={exp} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
