import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    title: "Styleka",
    subtitle: "Fashion E-Commerce Website",
    description:
      "A modern fashion e-commerce platform with a sleek UI, product catalog, shopping cart, and seamless user experience. Built with a focus on responsive design and intuitive navigation for fashion enthusiasts.",
    tags: ["React", "Firebase", "CSS", "E-Commerce"],
    color: "#ec4899",
    gradient: "from-pink-500/20 to-purple-500/20",
    link: "#",
  },
  {
    title: "GlossyTips",
    subtitle: "Responsive Web/App Project",
    description:
      "A beautifully designed responsive web and app project featuring clean typography, modern layouts, and smooth interactions. Optimized for all devices with attention to detail in every pixel.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    color: "#00d4ff",
    gradient: "from-cyan-500/20 to-blue-500/20",
    link: "#",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="glass-card rounded-2xl overflow-hidden transition-all duration-500 hover:border-[var(--neon-blue)]/40">
        <div
          className={`h-48 md:h-56 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.4 }}
              className="text-6xl md:text-7xl font-bold font-['Space_Grotesk'] opacity-20"
              style={{ color: project.color }}
            >
              {project.title[0]}
            </motion.div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#111127] via-transparent to-transparent" />

          <div className="absolute bottom-4 left-6 right-6">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/80 border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                {project.title}
              </h3>
              <p className="text-sm mt-1" style={{ color: project.color }}>
                {project.subtitle}
              </p>
            </div>
            <motion.div
              animate={isHovered ? { x: 0, opacity: 1 } : { x: -10, opacity: 0 }}
              className="text-white/60"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </motion.div>
          </div>
          <p className="text-sm text-white/50 leading-relaxed">
            {project.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm text-[var(--neon-blue)] tracking-[0.2em] uppercase font-medium">
            Featured Work
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 font-['Space_Grotesk']">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-lg mx-auto text-sm md:text-base">
            Here are some of the projects I've worked on, showcasing my skills in web development and design.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
