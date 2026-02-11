import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm text-[var(--neon-blue)] tracking-[0.2em] uppercase font-medium">
            Get To Know Me
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 font-['Space_Grotesk']">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[var(--neon-blue)]/10 to-transparent rounded-bl-full" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-[var(--neon-purple)]/10 to-transparent rounded-tr-full" />

              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-purple)] flex items-center justify-center text-2xl font-bold text-white font-['Space_Grotesk']">
                  AK
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Aniket Khullar</h3>
                  <p className="text-[var(--neon-blue)] text-sm font-medium">Web Developer</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-white/60">
                  <span className="w-2 h-2 rounded-full bg-[var(--neon-blue)]" />
                  <span>Based in India</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-white/60">
                  <span className="w-2 h-2 rounded-full bg-[var(--neon-purple)]" />
                  <span>Open to opportunities</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-white/60">
                  <span className="w-2 h-2 rounded-full bg-[var(--neon-pink)]" />
                  <span>Building creative web solutions</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-white/70 leading-relaxed text-base md:text-lg">
              I'm a creative and detail-oriented <span className="text-[var(--neon-blue)] font-medium">Web Developer</span> with
              a strong passion for building modern, responsive, and user-centric digital experiences.
            </p>
            <p className="text-white/70 leading-relaxed text-base md:text-lg">
              I specialize in front-end development using <span className="text-[var(--neon-purple)] font-medium">React, JavaScript, HTML, and CSS</span>,
              along with backend tools like Firebase. I love turning complex problems into simple,
              beautiful, and intuitive solutions.
            </p>
            <p className="text-white/70 leading-relaxed text-base md:text-lg">
              When I'm not coding, you'll find me exploring the latest web technologies,
              designing UI/UX concepts, or contributing to open-source projects. I believe in
              continuous learning and pushing boundaries in everything I create.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: "Projects", value: "10+" },
                { label: "Technologies", value: "8+" },
                { label: "Certifications", value: "5+" },
                { label: "Years Learning", value: "3+" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center glow-hover transition-all duration-300">
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-white/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
