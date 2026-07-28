import { motion } from "framer-motion";
import { ExternalLink, Award } from "lucide-react";
import { certificationsData } from "../constants/data";
import { fadeInUp, staggerContainer, staggerItem } from "../animations/variants";

const CertificateCard = ({ cert, index }) => (
  <motion.div
    variants={staggerItem}
    whileHover={{ y: -8, scale: 1.02 }}
    className="glass-card rounded-2xl p-6 flex flex-col transition-all duration-300 group"
    style={{
      border: "1px solid rgba(99,102,241,0.12)",
      background: "rgba(30,41,59,0.5)",
    }}
  >
    {/* Top: Logo + Badge */}
    <div className="flex items-start justify-between mb-4">
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center overflow-hidden p-2 bg-white/5 border border-white/10"
        style={{ borderColor: `${cert.color}25` }}
      >
        {cert.logo ? (
          <img
            src={cert.logo}
            alt={cert.issuer}
            className="w-full h-full object-contain filter brightness-100"
            style={{ mixBlendMode: "normal" }}
          />
        ) : (
          <span className="text-2xl">{cert.badge}</span>
        )}
      </div>
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05, type: "spring" }}
        className="flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full"
        style={{
          background: "rgba(245,158,11,0.12)",
          color: "#fbbf24",
          border: "1px solid rgba(245,158,11,0.25)",
        }}
      >
        <Award size={10} /> Certified
      </motion.span>
    </div>

    {/* Content */}
    <h3 className="font-bold text-white text-sm leading-snug mb-2 group-hover:text-indigo-300 transition-colors flex-1">
      {cert.name}
    </h3>
    <p className="text-slate-400 text-xs mb-1 font-medium">{cert.issuer}</p>
    <p className="text-slate-600 text-xs mb-5">{cert.date}</p>

    {/* View certificate button */}
    <motion.a
      href={cert.link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-semibold transition-all"
      style={{
        background: "rgba(99,102,241,0.12)",
        color: "#818cf8",
        border: "1px solid rgba(99,102,241,0.25)",
      }}
    >
      <ExternalLink size={13} />
      View Certificate
    </motion.a>
  </motion.div>
);

const Certifications = () => (
  <section
    id="certifications"
    className="section"
    style={{ background: "linear-gradient(to bottom, #1e293b, #0f172a)" }}
  >
    <div className="container mx-auto px-6">
      <motion.p
        variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="text-center text-sm font-semibold tracking-widest uppercase mb-3"
        style={{ color: "#818cf8" }}
      >Credentials</motion.p>
      <motion.h2
        variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="section-title gradient-text text-center mb-4"
      >Certifications</motion.h2>
      <motion.p
        variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="section-subtitle"
      >Continuous learning and professional development</motion.p>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {certificationsData.map((cert, i) => (
          <CertificateCard key={cert.id} cert={cert} index={i} />
        ))}
      </motion.div>
    </div>
  </section>
);

export default Certifications;
