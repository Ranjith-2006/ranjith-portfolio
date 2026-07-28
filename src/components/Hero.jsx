import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Download, Mail, ChevronDown } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa6";
import { personalInfo } from "../constants/data";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, staggerItem } from "../animations/variants";
import ThunderStorm from "./ThunderStorm";
import profileImg from "../assets/images/profile.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollDown = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const socials = [
    { icon: FaGithub, href: personalInfo.github, label: "GitHub", color: "#6366f1" },
    { icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn", color: "#0077B5" },
    { icon: FaTwitter, href: personalInfo.twitter, label: "Twitter", color: "#1DA1F2" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #04040f 0%, #070718 20%, #0a0a20 45%, #0d0d2a 70%, #0f172a 100%)"
      }}
    >
      {/* ThunderStorm: rain + lightning + clouds */}
      <ThunderStorm />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen py-28">
          {/* Left: Text content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            {/* Greeting badge */}
            <motion.div variants={staggerItem} className="mb-8">
              <span
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium"
                style={{
                  background: "rgba(99,102,241,0.12)",
                  border: "1px solid rgba(99,102,241,0.3)",
                  color: "#a5b4fc",
                }}
              >
                <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Available for Internships &amp; Full-time roles
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={staggerItem}
              className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text text-glow">
                {personalInfo.name}
              </span>
            </motion.h1>

            {/* Typing animation */}
            <motion.div
              variants={staggerItem}
              className="text-xl md:text-2xl font-semibold mb-8"
              style={{ color: "#94a3b8" }}
            >
              I&apos;m a{" "}
              <TypeAnimation
                sequence={personalInfo.roles.flatMap((r) => [r, 2000])}
                wrapper="span"
                repeat={Infinity}
                className="gradient-text"
                style={{ fontWeight: 700 }}
              />
            </motion.div>

            {/* Bio */}
            <motion.p
              variants={staggerItem}
              className="text-base md:text-lg leading-relaxed mb-10 max-w-xl"
              style={{ color: "#94a3b8", lineHeight: "1.85" }}
            >
              {personalInfo.bio}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={staggerItem}
              className="flex flex-wrap gap-5 mb-12"
            >
              <motion.a
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href={personalInfo.resume}
                download
                className="btn-primary relative z-10"
                style={{ boxShadow: "0 10px 30px rgba(99,102,241,0.4)" }}
              >
                <Download size={20} />
                Download Resume
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToContact}
                className="btn-secondary"
              >
                <Mail size={20} />
                Contact Me
              </motion.button>
            </motion.div>

            {/* Social icons */}
            <motion.div variants={staggerItem} className="flex items-center gap-5">
              <span className="text-slate-500 text-sm font-medium">Follow me:</span>
              {socials.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  <Icon size={20} style={{ color }} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>


          {/* Right: Profile image — slides in from top-right, storm effect */}
          <motion.div
            initial={{ opacity: 0, x: 180, y: -110, scale: 0.72, rotate: 10 }}
            animate={{ opacity: 1, x: 0,   y: 0,    scale: 1,    rotate: 0 }}
            transition={{ duration: 1.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            {/* Fixed-size wrapper so elements layer correctly */}
            <div className="relative" style={{ width: 340, height: 340 }}>

              {/* ── STORM RING 1: fast conic gradient (clockwise) ── */}
              <div
                className="storm-spin-fast"
                style={{
                  position: "absolute",
                  inset: "-4px",
                  borderRadius: "50%",
                  background: "conic-gradient(from 0deg, #6366f1, #8b5cf6, #06b6d4, transparent 65%, #6366f1)",
                }}
              />

              {/* ── STORM RING 2: dashed counter-clockwise ── */}
              <div
                className="storm-spin-ccw"
                style={{
                  position: "absolute",
                  inset: "-16px",
                  borderRadius: "50%",
                  border: "2px dashed rgba(99,102,241,0.6)",
                }}
              />

              {/* ── STORM RING 3: wide slow outer ring ── */}
              <div
                className="storm-spin-slow"
                style={{
                  position: "absolute",
                  inset: "-28px",
                  borderRadius: "50%",
                  border: "1.5px dashed rgba(6,182,212,0.35)",
                }}
              />

              {/* ── STORM GLOW: electric pulse ── */}
              <div
                className="storm-glow-pulse"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  pointerEvents: "none",
                  boxShadow: "0 0 45px rgba(99,102,241,0.9), 0 0 100px rgba(6,182,212,0.5), 0 0 150px rgba(139,92,246,0.35)",
                }}
              />

              {/* ── PROFILE IMAGE (gentle float) ── */}
              <div
                className="float-anim"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "4px solid transparent",
                  background: "linear-gradient(#0f172a, #0f172a) padding-box, linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4) border-box",
                  boxShadow: "0 0 50px rgba(99,102,241,0.35)",
                }}
              >
                <img
                  src={profileImg}
                  alt={`${personalInfo.name} - Portfolio Profile`}
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>

              {/* ── FLOATING BADGE: Projects Done ── */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.9, duration: 0.6 }}
                style={{ position: "absolute", bottom: "20px", left: "-44px", zIndex: 20 }}
              >
                <div
                  className="glass-card rounded-2xl p-4 float-anim"
                  style={{
                    background: "rgba(30,41,59,0.92)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(99,102,241,0.3)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                    minWidth: 90,
                  }}
                >
                  <div className="text-2xl font-black gradient-text">25+</div>
                  <div className="text-xs text-slate-400 mt-0.5">Projects Done</div>
                </div>
              </motion.div>

              {/* ── FLOATING BADGE: Certifications ── */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.1, duration: 0.6 }}
                style={{ position: "absolute", top: "10px", right: "-44px", zIndex: 20 }}
              >
                <div
                  className="glass-card rounded-2xl p-4 float-anim"
                  style={{
                    background: "rgba(30,41,59,0.92)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(139,92,246,0.3)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                    minWidth: 90,
                  }}
                >
                  <div className="text-2xl font-black" style={{ color: "#a78bfa" }}>12+</div>
                  <div className="text-xs text-slate-400 mt-0.5">Certifications</div>
                </div>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll down indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          className="float-anim"
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Hero;
