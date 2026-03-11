import { useRef, MouseEvent as ReactMouseEvent, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useBenefits } from "@/hooks/use-acm-data";
import { Globe, Book, Code, Briefcase, Users, Award, ArrowRight, Scan, Fingerprint, Phone } from "lucide-react";

const ICON_MAP: Record<string, any> = {
  globe: Globe,
  book: Book,
  code: Code,
  briefcase: Briefcase,
  users: Users,
  award: Award,
};

const BenefitCard = ({ benefit, index }: { benefit: any; index: number }) => {
  const Icon = ICON_MAP[benefit.icon] || Code;
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = useCallback(({ currentTarget, clientX, clientY }: ReactMouseEvent) => {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    mouseX.set((x / width - 0.5) * 2);
    mouseY.set((y / height - 0.5) * 2);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [10, -10]), { stiffness: 400, damping: 40 });
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-10, 10]), { stiffness: 400, damping: 40 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      className="relative p-8 rounded-3xl group cursor-pointer bg-white/[0.02] border border-white/5 hover:border-[#5482B4]/40 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden min-h-[250px] flex flex-col will-change-transform"
    >
      {/* Dynamic 3D Depth Background Layer optimized with translateZ */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#5482B4]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none transform-gpu"
        style={{ transform: "translateZ(-20px)" }}
      />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Icon Container Holographic transform optimized */}
      <div
        className="relative w-16 h-16 rounded-2xl bg-black/40 border border-[#5482B4]/30 flex items-center justify-center mb-8 group-hover:bg-[#5482B4]/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-[0_0_15px_rgba(84,130,180,0.2)] z-10 transform-gpu"
        style={{ transform: "translateZ(30px)" }}
      >
        <Icon className="w-8 h-8 text-[#C2E8FF] group-hover:text-white transition-colors" />

        {/* AR Scan Box effect on hover */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C2E8FF]/40 rounded-2xl transition-all duration-500 transform-gpu" />
        <Scan className="absolute -inset-2 w-20 h-20 text-[#C2E8FF]/0 group-hover:text-[#C2E8FF]/30 transition-all duration-700 animate-[spin_8s_linear_infinite] transform-gpu" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col transform-gpu" style={{ transform: "translateZ(20px)" }}>
        <h4 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-[#C2E8FF] transition-colors drop-shadow-md">
          {benefit.title}
        </h4>
        <p className="text-[#81B1E1]/80 leading-relaxed group-hover:text-white/90 transition-colors font-medium text-sm md:text-base">
          {benefit.description}
        </p>
      </div>

      {/* Decorative corner accents */}
      <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-[#C2E8FF]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-[#C2E8FF]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
};

export function Membership() {
  const { data: benefits } = useBenefits();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const titleY = useTransform(scrollYProgress, [0, 0.4], [100, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.2]);

  return (
    <section
      id="membership"
      ref={containerRef}
      className="py-32 relative overflow-hidden bg-[#000510] perspective-[2000px] z-0"
    >
      {/* Scrollytelling Immersive Backgrounds heavily optimized using radial-gradient */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-[radial-gradient(circle_at_center,rgba(84,130,180,0.05)_0%,transparent_60%)] pointer-events-none -z-20 will-change-transform"
      />

      {/* AR Cyberpunk Hex Grid Background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmVyc2lvbj0iMS4xIj48cGF0aCBkPSJNMCAyMGwxMC0xNy4zMmgMjBsMTAgMTcuMzItMTAgMTcuMzJIMTB6IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoODQsMTMwLDE4MCwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+')] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_10%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="text-center mb-24 relative will-change-transform"
        >
          {/* Glowing Aura behind Title optimized */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-32 bg-[radial-gradient(ellipse_at_center,rgba(84,130,180,0.2)_0%,transparent_60%)] pointer-events-none" />

          <h2 className="text-[#81B1E1] font-mono font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center justify-center gap-4">
            <span className="w-10 h-[1px] bg-gradient-to-r from-transparent to-[#81B1E1]" />
            Join the Network
            <span className="w-10 h-[1px] bg-gradient-to-l from-transparent to-[#81B1E1]" />
          </h2>
          <h3 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C2E8FF] via-[#00F0FF] to-[#0080FF] drop-shadow-[0_0_15px_rgba(0,184,255,0.4)] tracking-tight pb-2">
            Why Become a Node?
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
          {benefits?.map((benefit, i) => (
            <BenefitCard key={benefit.id} benefit={benefit} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="mt-32 text-center relative group will-change-transform"
        >
          {/* Holographic Panel Backdrop optimized */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#5482B4]/20 via-[#C2E8FF]/10 to-[#5482B4]/20 opacity-40 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none rounded-full" />

          <div className="relative max-w-4xl mx-auto rounded-[2.5rem] p-10 md:p-16 border border-[#5482B4]/30 bg-[#010814]/80 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] group-hover:border-[#C2E8FF]/40 transition-colors duration-500 backdrop-blur-xl">

            {/* Inner AR Graphic Elements using pure radial gradients rather than heavy blurs */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-[radial-gradient(circle_at_center,rgba(84,130,180,0.3)_0%,transparent_60%)] opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-[radial-gradient(circle_at_center,rgba(194,232,255,0.2)_0%,transparent_60%)] opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none" />

            {/* Scanning line for CTA optimized with translateX */}
            <motion.div
              animate={{ translateX: ["-50vw", "100vw"] }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className="absolute top-1/2 -translate-y-1/2 left-0 w-[2px] h-[200%] bg-gradient-to-b from-transparent via-[#C2E8FF]/30 to-transparent shadow-[0_0_15px_rgba(194,232,255,0.4)] rotate-12 pointer-events-none z-0 will-change-transform"
            />

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-20 h-20 mb-8 rounded-full bg-[#5482B4]/10 border border-[#5482B4]/50 flex items-center justify-center relative transform-gpu">
                <div className="absolute inset-0 border border-dashed border-[#C2E8FF]/30 rounded-full animate-spin-slow" />
                <Fingerprint className="w-10 h-10 text-[#C2E8FF]" />
              </div>

              <h4 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight drop-shadow-md">
                Ready to Initialize?
              </h4>
              <p className="text-[#81B1E1]/80 mb-10 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Connect your presence to the ACM mainframe today. Unlock a reality of opportunities, synchronize with peers, and access premium neural resources.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 mt-4 w-full justify-center">
                {/* Contact Box 1 */}
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 hover:border-[#5482B4]/50 transition-all duration-300">
                  <div className="p-3 bg-[#010814] rounded-xl border border-[#5482B4]/30">
                    <Phone className="w-5 h-5 text-[#81B1E1]" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-[#81B1E1]/70 font-mono tracking-wider uppercase mb-1">Nandhana</p>
                    <p className="text-white font-bold tracking-wide">+91 96059 33605</p>
                  </div>
                </div>

                {/* Contact Box 2 */}
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 hover:border-[#5482B4]/50 transition-all duration-300">
                  <div className="p-3 bg-[#010814] rounded-xl border border-[#5482B4]/30">
                    <Phone className="w-5 h-5 text-[#81B1E1]" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-[#81B1E1]/70 font-mono tracking-wider uppercase mb-1">Krishna</p>
                    <p className="text-white font-bold tracking-wide">+91 80753 03779</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
