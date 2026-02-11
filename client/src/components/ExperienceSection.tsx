import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const achievements = [
  {
    title: "Web Development Projects",
    description: "Successfully designed and developed multiple responsive web applications using modern frameworks and best practices.",
    icon: "01",
    color: "#00d4ff",
  },
  {
    title: "E-Commerce Solutions",
    description: "Built Styleka, a full-featured fashion e-commerce platform with seamless user experience and Firebase backend integration.",
    icon: "02",
    color: "#a855f7",
  },
  {
    title: "Responsive Design Expert",
    description: "Created pixel-perfect responsive designs including GlossyTips, optimized for all screen sizes and devices.",
    icon: "03",
    color: "#ec4899",
  },
  {
    title: "UI/UX Design",
    description: "Passionate about creating intuitive user interfaces with a keen eye for aesthetics, accessibility, and smooth interactions.",
    icon: "04",
    color: "#f59e0b",
  },
  {
    title: "Continuous Learner",
    description: "Actively pursuing certifications and staying updated with the latest web technologies, frameworks, and industry trends.",
    icon: "05",
    color: "#10b981",
  },
  {
    title: "Open Source Contributor",
    description: "Contributing to the developer community through open-source projects and knowledge sharing on platforms like GitHub.",
    icon: "06",
    color: "#6366f1",
  },
];

function AchievementCard({ item, index }: { item: typeof achievements[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="glass-card rounded-xl p-6 glow-hover transition-all duration-300 group relative overflow-hidden"
    >
      <div
        className="absolute top-0 right-0 w-20 h-20 opacity-5 group-hover:opacity-10 transition-opacity"
        style={{
          background: `radial-gradient(circle, ${item.color}, transparent)`,
        }}
      />

      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 transition-all duration-300"
          style={{
            background: `${item.color}15`,
            border: `1px solid ${item.color}30`,
            color: item.color,
          }}
        >
          {item.icon}
        </div>
        <div>
          <h3 className="text-base font-semibold text-white mb-2 font-['Space_Grotesk']">
            {item.title}
          </h3>
          <p className="text-sm text-white/50 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm text-[var(--neon-blue)] tracking-[0.2em] uppercase font-medium">
            What I've Accomplished
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 font-['Space_Grotesk']">
            Experience & <span className="gradient-text">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, i) => (
            <AchievementCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
