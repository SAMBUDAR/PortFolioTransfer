import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import { Suspense, useRef, useMemo, useState } from "react";
import { motion, useInView } from "framer-motion";
import * as THREE from "three";

const skills = [
  { name: "HTML", color: "#e34f26", icon: "<>" },
  { name: "CSS", color: "#1572b6", icon: "{}" },
  { name: "JavaScript", color: "#f7df1e", icon: "JS" },
  { name: "React", color: "#61dafb", icon: "R" },
  { name: "Firebase", color: "#ffca28", icon: "F" },
  { name: "UI/UX", color: "#a855f7", icon: "UX" },
];

function SkillCube({ position, color, label, index }: {
  position: [number, number, number];
  color: string;
  label: string;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.3 + index * 0.5;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.5 + index * 0.3;
    const scale = hovered ? 1.3 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <group position={position}>
        <mesh
          ref={meshRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={hovered ? 0.9 : 0.5}
            wireframe={!hovered}
            emissive={color}
            emissiveIntensity={hovered ? 0.5 : 0.2}
          />
        </mesh>
        <Text
          position={[0, -1.2, 0]}
          fontSize={0.25}
          color="white"
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter.json"
        >
          {label}
        </Text>
      </group>
    </Float>
  );
}

function SkillsScene() {
  const positions = useMemo(() => {
    const cols = 3;
    const spacing = 2.8;
    return skills.map((_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      return [
        (col - (cols - 1) / 2) * spacing,
        (1 - row) * 2.5,
        0,
      ] as [number, number, number];
    });
  }, []);

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#00d4ff" />
      <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#a855f7" />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#00d4ff" />

      {skills.map((skill, i) => (
        <SkillCube
          key={skill.name}
          position={positions[i]}
          color={skill.color}
          label={skill.name}
          index={i}
        />
      ))}
    </>
  );
}

function SkillCard({ skill, index }: { skill: typeof skills[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="glass-card rounded-xl p-6 text-center glow-hover transition-all duration-300 cursor-pointer group"
    >
      <div
        className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center text-lg font-bold transition-all duration-300 group-hover:shadow-lg"
        style={{
          background: `linear-gradient(135deg, ${skill.color}33, ${skill.color}11)`,
          border: `1px solid ${skill.color}44`,
          color: skill.color,
        }}
      >
        {skill.icon}
      </div>
      <h3 className="text-white font-semibold text-sm">{skill.name}</h3>
      <div className="mt-3 w-full bg-white/5 rounded-full h-1.5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "85%" }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)` }}
        />
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm text-[var(--neon-blue)] tracking-[0.2em] uppercase font-medium">
            What I Work With
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 font-['Space_Grotesk']">
            My <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        <div className="hidden lg:block w-full h-[400px] mb-12 rounded-2xl overflow-hidden">
          <Canvas camera={{ position: [0, 0, 7], fov: 50 }} gl={{ antialias: true, alpha: true }}>
            <Suspense fallback={null}>
              <SkillsScene />
            </Suspense>
          </Canvas>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
