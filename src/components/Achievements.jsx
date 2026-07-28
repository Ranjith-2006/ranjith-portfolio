import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { achievementsData } from "../constants/data";
import { fadeInUp, staggerContainer, staggerItem } from "../animations/variants";

// Zero-dependency animated number counter
const AnimatedCounter = ({ end, duration = 2.5, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animId;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const ease = 1 - Math.pow(1 - progress, 3);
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

const AchievementCard = ({ item, inView }) => (
  <motion.div
    variants={staggerItem}
    whileHover={{ y: -8, scale: 1.03 }}
    className="relative overflow-hidden rounded-2xl p-8 text-center group cursor-default transition-all duration-300"
    style={{
      background: "rgba(30,41,59,0.5)",
      border: "1px solid rgba(99,102,241,0.15)",
    }}
  >
    {/* Background glow on hover */}
    <div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      style={{
        background: "radial-gradient(circle at center, rgba(99,102,241,0.12) 0%, transparent 70%)",
      }}
    />

    <div className="relative z-10">
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
        className="text-5xl mb-4"
      >
        {item.icon}
      </motion.div>

      <div className="text-5xl font-black mb-2 gradient-text">
        {inView ? (
          <AnimatedCounter end={item.count} duration={2.5} suffix={item.suffix} />
        ) : `0${item.suffix}`}
      </div>

      <p className="text-slate-400 font-medium">{item.label}</p>
    </div>

    {/* Corner accent */}
    <div
      className="absolute top-0 right-0 w-16 h-16 opacity-10"
      style={{
        background: "linear-gradient(135deg, #6366f1, transparent)",
        borderRadius: "0 16px 0 100%",
      }}
    />
  </motion.div>
);

const Achievements = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="achievements" className="section" style={{ background: "#0f172a" }}>
      <div className="container mx-auto px-6">
        <motion.p
          variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-center text-sm font-semibold tracking-widest uppercase mb-3"
          style={{ color: "#818cf8" }}
        >Impact &amp; Numbers</motion.p>
        <motion.h2
          variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="section-title gradient-text text-center mb-4"
        >Achievements</motion.h2>
        <motion.p
          variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="section-subtitle"
        >Numbers that reflect my dedication and growth</motion.p>

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievementsData.map((item) => (
            <AchievementCard key={item.id} item={item} inView={inView} />
          ))}
        </motion.div>

        {/* Decorative bands */}
        <div className="mt-20 flex flex-col sm:flex-row gap-6">
          {[
            { emoji: "🥇", text: "Smart India Hackathon Finalist", sub: "National Level 2023" },
            { emoji: "⭐", text: "5-Star HackerRank Problem Solver", sub: "Java & Python" },
            { emoji: "🌟", text: "Top Student in CS Department", sub: "Academic Year 2023" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="flex-1 flex items-center gap-4 rounded-2xl p-5"
              style={{
                background: "rgba(99,102,241,0.06)",
                border: "1px solid rgba(99,102,241,0.15)",
              }}
            >
              <span className="text-4xl">{item.emoji}</span>
              <div>
                <p className="font-bold text-white text-sm">{item.text}</p>
                <p className="text-slate-500 text-xs mt-0.5">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
