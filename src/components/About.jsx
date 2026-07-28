import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, Target, Zap, Heart } from "lucide-react";
import { personalInfo, educationData, achievementsData } from "../constants/data";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, staggerItem } from "../animations/variants";

// Zero-dependency animated number counter — avoids react-countup ESM interop issues
const AnimatedCounter = ({ end, duration = 2.5, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animId;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(ease * end));
      if (progress < 1) {
        animId = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [end, duration]);

  return <>{count}{suffix}</>;
};

const SectionHeader = ({ title, subtitle }) => (
  <div className="text-center mb-16">
    <motion.p
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="text-sm font-semibold tracking-widest uppercase mb-3"
      style={{ color: "#818cf8" }}
    >
      Get To Know Me
    </motion.p>
    <motion.h2
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="section-title gradient-text"
    >
      {title}
    </motion.h2>
    <motion.p
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="section-subtitle"
    >
      {subtitle}
    </motion.p>
  </div>
);

const StatCard = ({ item, inView }) => (
  <motion.div
    variants={staggerItem}
    className="counter-card"
    whileHover={{ scale: 1.05 }}
  >
    <div className="text-4xl mb-2">{item.icon}</div>
    <div className="text-4xl font-black mb-1 gradient-text">
      {inView ? (
        <AnimatedCounter end={item.count} duration={2.5} suffix={item.suffix} />
      ) : (
        `0${item.suffix}`
      )}
    </div>
    <div className="text-slate-400 text-sm font-medium">{item.label}</div>
  </motion.div>
);

const StrengthCard = ({ icon: Icon, title, description, color }) => (
  <motion.div
    variants={staggerItem}
    whileHover={{ scale: 1.03, y: -5 }}
    className="glass-card rounded-2xl p-6 transition-all duration-300"
    style={{ borderColor: `${color}30` }}
  >
    <div
      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
      style={{ background: `${color}20` }}
    >
      <Icon size={24} style={{ color }} />
    </div>
    <h4 className="font-bold text-white mb-3 text-base">{title}</h4>
    <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const About = () => {
  const { ref: statsRef, inView: statsInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const strengths = [
    {
      icon: Zap,
      title: "Problem Solver",
      description: "I enjoy breaking down complex problems and crafting efficient, elegant solutions.",
      color: "#6366f1",
    },
    {
      icon: Heart,
      title: "Passionate Learner",
      description: "I continuously explore new technologies and stay ahead of industry trends.",
      color: "#8b5cf6",
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description: "Driven by impact, I build things that are not just functional but meaningful.",
      color: "#06b6d4",
    },
    {
      icon: GraduationCap,
      title: "Academic Excellence",
      description: "Strong academic foundation in CS fundamentals, algorithms, and software engineering.",
      color: "#f59e0b",
    },
  ];

  return (
    <section id="about" className="section" style={{ background: "linear-gradient(to bottom, #0f172a, #1e293b)" }}>
      <div className="container mx-auto px-6">
        <SectionHeader
          title="About Me"
          subtitle="A passionate developer crafting digital experiences"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Left: Bio + Objective */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-card rounded-2xl p-10">
              <h3 className="text-2xl font-bold text-white mb-5 flex items-center gap-3">
                <span className="text-3xl">👋</span> Who I Am
              </h3>
              <p className="text-slate-300 leading-relaxed mb-5" style={{ lineHeight: "1.85" }}>{personalInfo.bio}</p>
              <p className="text-slate-400 leading-relaxed" style={{ lineHeight: "1.85" }}>
                When I&apos;m not coding, I enjoy competitive programming, contributing to open source, 
                and exploring the latest in AI and machine learning.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-10" style={{ borderColor: "rgba(139,92,246,0.2)" }}>
              <h3 className="text-2xl font-bold text-white mb-5 flex items-center gap-3">
                <span className="text-3xl">🎯</span> Career Objective
              </h3>
              <p className="text-slate-300 leading-relaxed" style={{ lineHeight: "1.85" }}>{personalInfo.objective}</p>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-5">
              {[
                { label: "📍 Location", value: personalInfo.location },
                { label: "📧 Email", value: personalInfo.email },
                { label: "📞 Phone", value: personalInfo.phone },
                { label: "💼 Status", value: "Open to Opportunities" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-xl p-5"
                  style={{ background: "rgba(99,102,241,0.07)", border: "1px solid rgba(99,102,241,0.15)" }}
                >
                  <p className="text-slate-500 text-xs mb-2 uppercase tracking-wide font-medium">{label}</p>
                  <p className="text-slate-200 text-sm font-semibold truncate">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Education Timeline */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-3xl">🎓</span> Education
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div
                className="absolute left-6 top-0 bottom-0 w-0.5"
                style={{ background: "linear-gradient(to bottom, #6366f1, #8b5cf6, transparent)" }}
              />

              <div className="space-y-8">
                {educationData.map((edu, i) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="flex gap-6"
                  >
                    {/* Timeline dot */}
                    <div className="flex-shrink-0 relative">
                      <div className="timeline-dot mt-1" />
                    </div>

                    <div
                      className="glass-card rounded-2xl p-6 flex-1"
                      style={{}}
                    >
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h4 className="font-bold text-white text-base">{edu.degree}</h4>
                        <span
                          className="text-xs px-3 py-1 rounded-full flex-shrink-0"
                          style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc" }}
                        >
                          {edu.duration}
                        </span>
                      </div>
                      <p className="text-indigo-400 font-medium text-sm mb-1">{edu.institution}</p>
                      <p className="text-slate-500 text-sm mb-3">{edu.grade}</p>
                      <p className="text-slate-400 text-sm leading-relaxed">{edu.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          ref={statsRef}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24"
        >
          {achievementsData.map((item) => (
            <StatCard key={item.id} item={item} inView={statsInView} />
          ))}
        </motion.div>

        {/* Strengths */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-12">
            Personal <span className="gradient-text">Strengths</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {strengths.map((s) => (
              <StrengthCard key={s.title} {...s} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
