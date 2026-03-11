import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { Link } from "react-scroll";
import { ArrowRight, Hexagon, Cpu, Network } from "lucide-react";
import logoImage from "@assets/Frame_2__2___1_-removebg-preview.png";
import { useRef, useEffect } from "react";

const FloatingElement = ({ children, delay = 0, yOffset = 20, duration = 3 }: any) => {
  return (
    <motion.div
      animate={{ y: [0, -yOffset, 0] }}
      transition={{ repeat: Infinity, duration, delay, ease: "easeInOut" }}
      className="absolute pointer-events-none will-change-transform"
    >
      {children}
    </motion.div>
  );
};

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  // Optimized Mouse parallax effect without React state re-renders
  const mouseX = useSpring(0, { stiffness: 400, damping: 50 });
  const mouseY = useSpring(0, { stiffness: 400, damping: 50 });

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = 0;
    const throttleDelay = 16; // Roughly 60fps

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastTime < throttleDelay) return;
      lastTime = now;

      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => {
        mouseX.set((e.clientX / window.innerWidth - 0.5) * -40);
        mouseY.set((e.clientY / window.innerHeight - 0.5) * -40);
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mouseX, mouseY]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-[#000510] perspective-[1000px]"
    >
      {/* Deep Background AR Elements */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0 will-change-transform">
        <div className="absolute inset-0 bg-gradient-to-br from-[#010814] via-[#051525] to-[#000510]" />

        {/* Holographic Orbs - Optimized using radial gradients instead of heavy CSS blurs */}
        <motion.div
          style={{ x: mouseX, y: mouseY }}
          className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-[radial-gradient(circle_at_center,rgba(84,130,180,0.2)_0%,transparent_60%)] animate-pulse will-change-transform"
        />
        <motion.div
          style={{ x: useTransform(mouseX, v => -v), y: useTransform(mouseY, v => -v) }}
          className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] rounded-full bg-[radial-gradient(circle_at_center,rgba(194,232,255,0.1)_0%,transparent_60%)] will-change-transform"
        />

        {/* Cyberpunk Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(84,130,180,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(84,130,180,0.05)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)] pointer-events-none" />

        {/* Diagonal Glaze Effect */}
        <motion.div
          animate={{ translateX: ["-50vw", "150vw"] }}
          transition={{ repeat: Infinity, duration: 7, ease: "linear" }}
          className="absolute -top-[20%] -bottom-[20%] w-[30vw] bg-gradient-to-r from-transparent via-[#C2E8FF]/25 to-transparent skew-x-[45deg] pointer-events-none z-0 blur-[50px] will-change-transform"
        />
      </motion.div>

      {/* Floating 3D Elements */}
      <div className="absolute inset-0 overflow-hidden z-10 pointer-events-none">
        <FloatingElement delay={0} yOffset={30} duration={4}>
          <div className="absolute top-[20vh] left-[15vw] text-[#5482B4]/20">
            <Hexagon size={64} strokeWidth={1} />
          </div>
        </FloatingElement>
        <FloatingElement delay={1} yOffset={25} duration={5}>
          <div className="absolute top-[60vh] right-[15vw] text-[#C2E8FF]/20">
            <Cpu size={48} strokeWidth={1} />
          </div>
        </FloatingElement>
        <FloatingElement delay={2} yOffset={40} duration={6}>
          <div className="absolute bottom-[20vh] left-[25vw] text-[#81B1E1]/20">
            <Network size={56} strokeWidth={1} />
          </div>
        </FloatingElement>
      </div>

      <motion.div
        style={{ scale, y: useTransform(scrollYProgress, [0, 1], ["0%", "30%"]) }}
        className="max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center relative z-20 will-change-transform"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotateY: 90 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          transition={{ duration: 1, type: "spring", bounce: 0.4 }}
          className="mb-12 relative group cursor-pointer will-change-transform"
        >
          {/* Glowing Aura behind logo */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(84,130,180,0.4)_0%,transparent_70%)] opacity-30 group-hover:opacity-60 transition-opacity duration-700 rounded-full animate-pulse pointer-events-none" />

          <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full border border-white/10 shadow-[0_0_50px_rgba(84,130,180,0.2)] p-4 bg-black/40 backdrop-blur-xl overflow-hidden group-hover:border-[#5482B4]/50 transition-colors duration-500 transform-gpu">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <img
              src={logoImage}
              alt="ASIET ACM Logo"
              className="relative w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] group-hover:scale-110 transition-transform duration-700"
              loading="eager"
            />
          </div>

          {/* Orbiting rings */}
          <div className="absolute -inset-4 rounded-full border border-dashed border-[#5482B4]/30 animate-[spin_10s_linear_infinite] pointer-events-none transform-gpu" />
          <div className="absolute -inset-8 rounded-full border border-dashed border-[#C2E8FF]/20 animate-[spin_15s_linear_infinite_reverse] pointer-events-none transform-gpu" />
        </motion.div>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight max-w-5xl drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)] relative will-change-transform"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#0080FF] drop-shadow-[0_0_10px_rgba(0,240,255,0.4)] pr-2 inline-block mb-3 font-semibold tracking-wide text-3xl md:text-5xl lg:text-6xl">Welcome to</span> <br />
          <span className="relative inline-block mt-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#00B8FF] to-[#0080FF] drop-shadow-[0_0_20px_rgba(0,184,255,0.6)]">ASIET ACM</span>
          </span>
          <br />
          <span className="text-[#81B1E1]/60 tracking-wider">Student Chapter</span>
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-[#81B1E1]/80 max-w-2xl mb-14 font-medium tracking-wide will-change-transform justify-center"
        >
          We are a community driven to learn, innovate and lead. Join us in shaping the future of technology and computing.
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
          className="relative group will-change-transform"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[#5482B4] via-[#C2E8FF] to-[#5482B4] rounded-full opacity-30 group-hover:opacity-70 transition duration-500 group-hover:duration-200 animate-gradient-x blur-sm pointer-events-none" />

          <Link
            to="about"
            smooth={true}
            duration={1000}
            offset={-80}
            className="relative flex items-center gap-3 px-10 py-5 bg-[#010814] border border-[#5482B4]/50 rounded-full text-white font-bold text-lg cursor-pointer overflow-hidden transition-all hover:scale-105 transform-gpu"
          >
            {/* Holographic sweep effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

            <span className="relative z-10 group-hover:text-[#C2E8FF] transition-colors">Explore Chapter</span>
            <div className="relative z-10 w-8 h-8 rounded-full bg-[#5482B4]/20 flex items-center justify-center group-hover:bg-[#5482B4]/40 transition-colors">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
