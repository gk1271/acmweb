import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Lightbulb, Code2, Rocket, Share2 } from "lucide-react";

const VALUES = [
  {
    icon: Lightbulb,
    title: "Learn",
    description: "Continuous learning through interactive neural-workshops, augmented seminars, and peer-to-peer knowledge nodes."
  },
  {
    icon: Code2,
    title: "Innovate",
    description: "Building creative solutions to reality-bending problems through hackathons and cybernetic projects."
  },
  {
    icon: Rocket,
    title: "Lead",
    description: "Developing command protocols and guiding the next generation of tech enthusiasts."
  }
];

const ValueCard = ({ value, index }: { value: typeof VALUES[0]; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className={`relative group p-6 sm:p-8 rounded-3xl flex gap-6 items-start cursor-pointer bg-white/[0.02] border border-white/5 hover:border-[#5482B4]/50 hover:bg-white/[0.05] hover:shadow-[0_0_40px_rgba(84,130,180,0.15)] transition-all duration-500 overflow-hidden will-change-transform ${index === 1 ? "lg:ml-12" : index === 2 ? "lg:ml-24" : ""
        }`}
    >
      {/* Dynamic Hover Background */}
      < div
        className="absolute inset-0 bg-gradient-to-r from-[#5482B4]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none transform-gpu"
        style={{ transform: "translateZ(-20px)" }}
      />

      {/* Holographic scanner effect using translateY for perf */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#C2E8FF]/10 to-transparent opacity-0 group-hover:opacity-100 mix-blend-overlay pointer-events-none overflow-hidden">
        <motion.div
          animate={{ translateY: ["-100%", "200%"] }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="w-full h-1/2 bg-gradient-to-b from-transparent to-[#C2E8FF]/20 will-change-transform"
        />
      </div>

      <div
        className="relative w-16 h-16 rounded-2xl bg-black/40 border border-[#5482B4]/30 flex items-center justify-center shrink-0 text-[#C2E8FF] group-hover:scale-110 group-hover:bg-[#5482B4]/20 transition-all duration-500 z-10 transform-gpu"
        style={{ transform: "translateZ(40px)" }}
      >
        <value.icon className="w-8 h-8 group-hover:text-white transition-colors" />

        {/* Ring orbiting icon */}
        <div className="absolute inset-[-4px] rounded-2xl border border-dashed border-[#C2E8FF]/0 group-hover:border-[#C2E8FF]/40 group-hover:animate-[spin_4s_linear_infinite] transition-colors duration-500 pointer-events-none transform-gpu" />
      </div>

      <div className="relative z-10 transform-gpu" style={{ transform: "translateZ(30px)" }}>
        <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-[#C2E8FF] group-hover:drop-shadow-[0_0_8px_rgba(194,232,255,0.8)] transition-all">
          {value.title}
        </h4>
        <p className="text-[#81B1E1]/80 leading-relaxed font-medium group-hover:text-white/90 transition-colors">
          {value.description}
        </p>
      </div>
    </motion.div >
  );
};

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const nodeRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-32 relative overflow-hidden bg-[#000510] perspective-[2000px] z-0"
    >
      {/* Optimized Scrollytelling Cinematic Background (Using radial gradient) */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]) }}
        className="absolute right-[-10%] top-1/4 w-[40rem] h-[40rem] bg-[radial-gradient(circle_at_center,rgba(84,130,180,0.15)_0%,transparent_60%)] pointer-events-none -z-10 will-change-transform"
      />
      <div className="absolute left-[-10%] bottom-1/4 w-[50rem] h-[50rem] bg-[radial-gradient(circle_at_center,rgba(26,74,124,0.15)_0%,transparent_60%)] pointer-events-none -z-10" />

      {/* AR Neural Network Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(194,232,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(194,232,255,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Text Content with Scrollytelling Parallax */}
          <motion.div
            style={{ y: textY, opacity }}
            className="relative will-change-transform"
          >
            {/* Holographic Glowing Orb */}
            <div className="absolute -left-20 top-0 w-64 h-64 bg-[radial-gradient(circle_at_center,rgba(84,130,180,0.2)_0%,transparent_60%)] pointer-events-none animate-pulse" />

            <h2 className="text-[#81B1E1] font-mono font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-gradient-to-r from-[#81B1E1] to-transparent" />
              About System
            </h2>

            <h3 className="text-5xl md:text-6xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[#C2E8FF] via-[#00F0FF] to-[#0080FF] drop-shadow-[0_0_15px_rgba(0,184,255,0.4)] tracking-tight leading-tight pb-2">
              Empowering Minds,<br />Transforming Future.
            </h3>

            <div className="relative pl-6 border-l w-full border-[#5482B4]/30 mb-8 overflow-hidden group">
              {/* AR Laser scan on border optimized with translateY */}
              <motion.div
                animate={{ translateY: ["-200%", "500%"] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                className="absolute left-[-1px] top-0 w-[2px] h-12 bg-[#C2E8FF] shadow-[0_0_10px_#C2E8FF] will-change-transform"
              />

              <p className="text-[#81B1E1]/80 text-lg md:text-xl leading-relaxed font-medium">
                The Adi Shankara Institute of Engineering and Technology (ASIET) ACM Student Chapter is a dynamic nexus of technology enthusiasts. We provide a platform for students to explore their passion for computing, connect with industry experts, and develop essential technical capabilities.
              </p>
            </div>

            <p className="text-[#81B1E1]/70 text-lg leading-relaxed font-medium">
              From competitive programming to cutting-edge AI research, our chapter facilitates an environment where innovation thrives and visionary leaders are forged.
            </p>

            {/* Neural connection animated decoration */}
            <motion.div
              style={{ rotate: nodeRotate }}
              className="mt-12 flex items-center justify-center w-24 h-24 relative opacity-50 will-change-transform"
            >
              <Share2 className="w-8 h-8 text-[#C2E8FF] absolute" />
              <div className="absolute inset-0 border border-dashed border-[#5482B4] rounded-full animate-spin-slow transform-gpu" />
              <div className="absolute -inset-4 border border-dashed border-[#81B1E1]/40 rounded-full animate-[spin_10s_linear_infinite_reverse] transform-gpu" />
            </motion.div>

          </motion.div>

          {/* Staggered 3D AR Cards */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 relative z-20">
            {/* Connecting laser line between cards for AR feel */}
            <div className="hidden lg:block absolute left-8 top-16 bottom-16 w-[1px] bg-gradient-to-b from-transparent via-[#5482B4]/30 to-transparent -z-10" />

            {VALUES.map((value, i) => (
              <ValueCard key={value.title} value={value} index={i} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
