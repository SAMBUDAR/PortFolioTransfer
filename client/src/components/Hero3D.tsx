import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Stars } from "@react-three/drei";
import { Suspense, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";

function FloatingShape({ position, color, size, speed, shape }: {
  position: [number, number, number];
  color: string;
  size: number;
  speed: number;
  shape: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3;
    meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.5;
  });

  const geometry = useMemo(() => {
    switch (shape) {
      case "icosahedron": return <icosahedronGeometry args={[size, 0]} />;
      case "octahedron": return <octahedronGeometry args={[size]} />;
      case "torus": return <torusGeometry args={[size, size * 0.4, 16, 32]} />;
      case "torusKnot": return <torusKnotGeometry args={[size * 0.7, size * 0.25, 64, 16]} />;
      case "dodecahedron": return <dodecahedronGeometry args={[size]} />;
      default: return <boxGeometry args={[size, size, size]} />;
    }
  }, [shape, size]);

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        {geometry}
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.6}
          wireframe
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function GlowingSphere({ position, color, size }: {
  position: [number, number, number];
  color: string;
  size: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.5;
  });

  return (
    <Float speed={1.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[size, 32, 32]} />
        <MeshWobbleMaterial
          color={color}
          transparent
          opacity={0.3}
          factor={0.3}
          speed={1}
        />
      </mesh>
      <pointLight position={position} color={color} intensity={2} distance={8} />
    </Float>
  );
}

function ParticleField() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 200;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    particlesRef.current.rotation.x = state.clock.elapsedTime * 0.01;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#00d4ff" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function Scene() {
  const shapes = useMemo(() => [
    { position: [-3, 2, -2] as [number, number, number], color: "#00d4ff", size: 0.8, speed: 1.2, shape: "icosahedron" },
    { position: [3.5, -1, -3] as [number, number, number], color: "#a855f7", size: 0.6, speed: 0.8, shape: "octahedron" },
    { position: [-2, -2, -1] as [number, number, number], color: "#ec4899", size: 0.5, speed: 1.5, shape: "torus" },
    { position: [2, 2.5, -4] as [number, number, number], color: "#00d4ff", size: 0.7, speed: 1, shape: "dodecahedron" },
    { position: [4, 0, -2] as [number, number, number], color: "#a855f7", size: 0.4, speed: 1.3, shape: "torusKnot" },
    { position: [-4, 0.5, -3] as [number, number, number], color: "#ec4899", size: 0.5, speed: 0.9, shape: "box" },
  ], []);

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.3} color="#00d4ff" />
      <directionalLight position={[-5, -3, -5]} intensity={0.2} color="#a855f7" />

      <Stars radius={50} depth={50} count={1000} factor={3} saturation={0} fade speed={0.5} />
      <ParticleField />

      {shapes.map((shape, i) => (
        <FloatingShape key={i} {...shape} />
      ))}

      <GlowingSphere position={[-1, 1, -5]} color="#00d4ff" size={1.5} />
      <GlowingSphere position={[2, -1, -6]} color="#a855f7" size={1} />
    </>
  );
}

export default function Hero3D() {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 60 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: "transparent" }}
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0f]" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-4"
        >
          <span className="text-sm md:text-base font-medium text-[var(--neon-blue)] tracking-[0.3em] uppercase">
            Welcome to my portfolio
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 font-['Space_Grotesk']"
        >
          <span className="text-white">Hi, I'm </span>
          <span className="gradient-text">Aniket</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed"
        >
          A passionate Web Developer crafting beautiful, interactive, and
          user-friendly digital experiences with modern technologies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)] text-white font-semibold text-sm hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all duration-300 hover:scale-105"
          >
            View My Work
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3 rounded-full border border-[var(--neon-blue)]/40 text-white/80 font-semibold text-sm hover:bg-[var(--neon-blue)]/10 hover:border-[var(--neon-blue)] transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1"
          >
            <motion.div className="w-1.5 h-3 bg-[var(--neon-blue)] rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
