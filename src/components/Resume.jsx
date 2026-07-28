import { motion } from "framer-motion";
import { Download, Printer, FileText, Eye } from "lucide-react";
import { personalInfo } from "../constants/data";
import { fadeInUp, fadeInLeft, fadeInRight } from "../animations/variants";

const Resume = () => {
  const handlePrint = () => window.print();

  return (
    <section
      id="resume"
      className="section"
      style={{ background: "linear-gradient(to bottom, #0f172a, #1e293b)" }}
    >
      <div className="container mx-auto px-6">
        <motion.p
          variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-center text-sm font-semibold tracking-widest uppercase mb-3"
          style={{ color: "#818cf8" }}
        >My Document</motion.p>
        <motion.h2
          variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="section-title gradient-text text-center mb-4"
        >Resume</motion.h2>
        <motion.p
          variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="section-subtitle"
        >A comprehensive overview of my skills, education, and experience</motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: Info & Actions */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-6">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15))" }}
              >
                <FileText size={28} className="text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{personalInfo.name}</h3>
              <p className="text-indigo-400 font-medium text-sm mb-4">{personalInfo.title}</p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Last updated: July 2025. Contains full details of my technical skills, 
                education, projects, and professional experience.
              </p>
            </div>

            {/* Download button */}
            <motion.a
              href={personalInfo.resume}
              download="YourName_Resume.pdf"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl font-bold text-white transition-all"
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                boxShadow: "0 8px 25px rgba(99,102,241,0.4)",
              }}
            >
              <Download size={20} />
              Download PDF
            </motion.a>

            {/* Print button */}
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePrint}
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl font-bold transition-all"
              style={{
                background: "rgba(99,102,241,0.08)",
                border: "1.5px solid rgba(99,102,241,0.3)",
                color: "#a5b4fc",
              }}
            >
              <Printer size={20} />
              Print Resume
            </motion.button>

            {/* Highlights */}
            <div className="glass-card rounded-2xl p-5">
              <h4 className="text-slate-300 font-semibold text-sm mb-4">Resume Highlights</h4>
              <ul className="space-y-3">
                {[
                  { icon: "🎓", text: "B.Tech CS Engineering - 2025" },
                  { icon: "💼", text: "1 Internship Experience" },
                  { icon: "🚀", text: "25+ Projects Completed" },
                  { icon: "🏆", text: "12+ Certifications" },
                  { icon: "⚡", text: "500+ Problems Solved" },
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 text-sm text-slate-400"
                  >
                    <span>{item.icon}</span>
                    <span>{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Resume preview placeholder */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(99,102,241,0.2)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
            >
              {/* Browser chrome */}
              <div
                className="flex items-center gap-2 px-5 py-3"
                style={{ background: "rgba(15,23,42,0.9)", borderBottom: "1px solid rgba(99,102,241,0.1)" }}
              >
                <div className="w-3 h-3 rounded-full bg-red-500 opacity-80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-80" />
                <div className="w-3 h-3 rounded-full bg-green-500 opacity-80" />
                <div
                  className="flex-1 ml-3 rounded-md px-3 py-1 text-xs text-slate-500"
                  style={{ background: "rgba(30,41,59,0.6)" }}
                >
                  {personalInfo.name} — Resume.pdf
                </div>
              </div>

              {/* Resume content preview */}
              <div
                className="p-8 min-h-96"
                style={{ background: "linear-gradient(135deg, rgba(30,41,59,0.8), rgba(15,23,42,0.9))" }}
              >
                <div className="flex items-center gap-4 mb-6 pb-6" style={{ borderBottom: "1px solid rgba(99,102,241,0.15)" }}>
                  <div className="flex flex-col">
                    <h2 className="text-2xl font-black text-white">{personalInfo.name}</h2>
                    <p className="text-indigo-400 font-semibold">{personalInfo.title}</p>
                    <div className="flex flex-wrap gap-4 mt-2 text-xs text-slate-500">
                      <span>📧 {personalInfo.email}</span>
                      <span>📞 {personalInfo.phone}</span>
                      <span>📍 {personalInfo.location}</span>
                    </div>
                  </div>
                </div>

                {/* Section placeholders */}
                {["Technical Skills", "Education", "Experience", "Projects", "Certifications"].map((section) => (
                  <div key={section} className="mb-5">
                    <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider mb-2">
                      {section}
                    </h3>
                    <div className="space-y-1.5">
                      <div className="h-2 rounded" style={{ background: "rgba(99,102,241,0.15)", width: "95%" }} />
                      <div className="h-2 rounded" style={{ background: "rgba(99,102,241,0.1)", width: "80%" }} />
                      <div className="h-2 rounded" style={{ background: "rgba(99,102,241,0.08)", width: "70%" }} />
                    </div>
                  </div>
                ))}

                {/* CTA overlay */}
                <div className="mt-8 text-center">
                  <motion.a
                    href={personalInfo.resume}
                    download
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
                    style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "white" }}
                  >
                    <Eye size={16} /> View Full Resume
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
