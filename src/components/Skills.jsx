import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  SiC, SiCplusplus, SiPython, SiJavascript, SiHtml5, SiCss,
  SiReact, SiTailwindcss, SiBootstrap, SiNodedotjs, SiExpress,
  SiMongodb, SiMysql, SiGit, SiGithub, SiPostman, SiVite,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";
import { FaJava } from "react-icons/fa";
import { skillsData } from "../constants/data";
import { fadeInUp, staggerContainer, staggerItem } from "../animations/variants";

// Icon map
const iconMap = {
  SiC, SiCplusplus, SiPython, SiJavascript, SiHtml5, SiCss,
  SiReact, SiTailwindcss, SiBootstrap, SiNodedotjs, SiExpress,
  SiMongodb, SiMysql, SiGit, SiGithub, TbBrandVscode,
  SiPostman, SiVite, FaJava,
};

const coreSkills = [
  { name: "C", icon: SiC, level: 80, color: "#A8B9CC", glow: "rgba(168, 185, 204, 0.4)" },
  { name: "C++", icon: SiCplusplus, level: 82, color: "#00599C", glow: "rgba(0, 89, 156, 0.4)" },
  { name: "Java", icon: FaJava, level: 85, color: "#ED8B00", glow: "rgba(237, 139, 0, 0.4)" },
  { name: "HTML", icon: SiHtml5, level: 95, color: "#E34F26", glow: "rgba(227, 79, 38, 0.4)" },
  { name: "CSS", icon: SiCss, level: 90, color: "#1572B6", glow: "rgba(21, 114, 182, 0.4)" },
  { name: "JavaScript", icon: SiJavascript, level: 92, color: "#F7DF1E", glow: "rgba(247, 223, 30, 0.4)" },
  { name: "React", icon: SiReact, level: 90, color: "#61DAFB", glow: "rgba(97, 218, 251, 0.4)" },
];

const CubeCard = ({ skill, index }) => {
  const Icon = skill.icon;
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={staggerItem}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{
        y: -10,
        rotateX: 8,
        rotateY: -8,
        scale: 1.05,
        transition: { type: "spring", stiffness: 300, damping: 15 }
      }}
      className="relative aspect-square rounded-2xl flex flex-col items-center justify-center p-6 cursor-default transition-all duration-300 overflow-hidden text-center"
      style={{
        background: hovered ? "rgba(30, 41, 59, 0.7)" : "rgba(30, 41, 59, 0.4)",
        border: hovered ? `1px solid ${skill.color}` : "1px solid rgba(99, 102, 241, 0.12)",
        boxShadow: hovered ? `0 15px 35px ${skill.glow}` : "none",
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
    >
      {/* Top right percentage pill */}
      <span
        className="absolute top-3 right-3 text-[10px] font-black px-2 py-0.5 rounded-full select-none"
        style={{
          background: "rgba(255, 255, 255, 0.05)",
          color: skill.color,
          border: `1px solid ${skill.color}30`,
          backdropFilter: "blur(5px)",
        }}
      >
        {skill.level}%
      </span>

      {/* Background glow circle */}
      <div
        className="absolute w-16 h-16 rounded-full blur-2xl opacity-20 pointer-events-none transition-all duration-300"
        style={{
          background: skill.color,
          transform: hovered ? "scale(1.5)" : "scale(1)",
        }}
      />

      {/* Icon */}
      <motion.div
        animate={hovered ? { scale: 1.15, rotate: 5 } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-3 relative z-10"
      >
        <Icon size={44} style={{ color: skill.color }} />
      </motion.div>

      {/* Skill Name */}
      <span className="font-bold text-slate-200 text-sm tracking-wide relative z-10">
        {skill.name}
      </span>

      {/* Glowing progress line at the very bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 1.5, delay: index * 0.1 }}
          style={{
            background: skill.color,
            height: "100%",
            boxShadow: `0 0 10px ${skill.color}`,
          }}
        />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="section" style={{ background: "#0f172a" }}>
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
          My Technical Arsenal
        </motion.p>
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="section-title gradient-text text-center mb-4"
        >
          Skills &amp; Expertise
        </motion.h2>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-slate-300 text-base md:text-lg leading-relaxed font-medium">
            Skilled in <strong className="text-white">C, C++, Java, HTML, CSS, JavaScript,</strong> and <strong className="text-white">React</strong>. Passionate about building responsive, user-friendly web applications and continuously learning modern technologies to grow as a Full Stack Developer.
          </p>
        </motion.div>

        {/* Core Cube Skills Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 mb-24 justify-center"
        >
          {coreSkills.map((skill, i) => (
            <CubeCard key={skill.name} skill={skill} index={i} />
          ))}
        </motion.div>

        {/* Categories Details Tab */}
        <div className="pt-12 border-t border-white/5">
          <h3 className="text-center text-lg font-bold text-white mb-10">
            Explore All <span className="gradient-text">Technical Details</span>
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" ref={ref}>
            {/* Category selector */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-3"
            >
              {skillsData.map((cat, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveCategory(i)}
                  className="w-full text-left rounded-xl p-4 transition-all duration-300"
                  style={{
                    background: activeCategory === i
                      ? "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))"
                      : "rgba(30,41,59,0.3)",
                    border: activeCategory === i
                      ? "1px solid rgba(99,102,241,0.3)"
                      : "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-2xl">{cat.icon}</span>
                    <span className={`font-bold text-sm ${activeCategory === i ? "text-indigo-300" : "text-slate-300"}`}>
                      {cat.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{cat.skills.length} skills</p>
                </motion.button>
              ))}
            </motion.div>

            {/* Skills grid details */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{skillsData[activeCategory].icon}</span>
                <div>
                  <h4 className="text-xl font-bold text-white">
                    {skillsData[activeCategory].category}
                  </h4>
                  <p className="text-slate-500 text-sm">
                    {skillsData[activeCategory].skills.length} technologies
                  </p>
                </div>
              </div>

              <motion.div
                key={activeCategory}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {skillsData[activeCategory].skills.map((skill) => {
                  const Icon = iconMap[skill.icon];
                  return (
                    <motion.div
                      key={skill.name}
                      variants={staggerItem}
                      whileHover={{ scale: 1.01 }}
                      className="group glass-card rounded-xl p-4 transition-all duration-300 cursor-default"
                      style={{ border: "1px solid rgba(99,102,241,0.1)" }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                            style={{ background: "rgba(99,102,241,0.15)" }}
                          >
                            {Icon && <Icon size={20} style={{ color: "#818cf8" }} />}
                          </div>
                          <span className="font-semibold text-slate-200 text-sm">{skill.name}</span>
                        </div>
                        <span
                          className="text-xs font-bold px-2 py-1 rounded-full"
                          style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc" }}
                        >
                          {skill.level}%
                        </span>
                      </div>

                      {/* Animated progress bar */}
                      <div className="skill-bar">
                        <motion.div
                          className="skill-bar-fill"
                          initial={{ width: 0 }}
                          animate={{ width: inView ? `${skill.level}%` : "0%" }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
