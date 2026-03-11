import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useExecom, type ExecomMember } from "@/hooks/use-acm-data";
import { useRef, MouseEvent as ReactMouseEvent, useCallback } from "react";

const MemberCard = ({ member, index }: { member: ExecomMember; index: number }) => {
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

  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [15, -15]), { stiffness: 400, damping: 40 });
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-15, 15]), { stiffness: 400, damping: 40 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
      className="group relative flex flex-col items-center text-center p-6 sm:p-8 rounded-[2.5rem] cursor-pointer bg-gradient-to-b from-white/[0.03] to-transparent border-2 border-[#5482B4]/40 hover:border-[#81B1E1] hover:bg-gradient-to-b hover:from-white/[0.08] hover:to-[#5482B4]/10 transition-all duration-700 ease-out will-change-transform shadow-lg hover:shadow-[0_0_40px_rgba(84,130,180,0.3)] shadow-[0_0_15px_rgba(84,130,180,0.1)]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
    >
      {/* 3D Depth Card Background */}
      <div
        className="absolute inset-0 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_top,rgba(194,232,255,0.15),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none transform-gpu"
        style={{ transform: "translateZ(-30px)" }}
      />

      {/* Profile Image Container */}
      <div
        className="relative w-36 h-36 md:w-48 md:h-48 mb-8 rounded-full p-[3px] bg-gradient-to-br from-white/20 via-white/5 to-transparent group-hover:from-[#C2E8FF] group-hover:via-[#5482B4] hover:shadow-[0_0_50px_rgba(194,232,255,0.4)] group-hover:to-transparent transition-all duration-700 transform-gpu"
        style={{ transform: "translateZ(40px)" }}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[#000510] flex items-center justify-center relative shadow-[inset_0_4px_20px_rgba(0,0,0,0.9)] border border-black/80">
          {/* Holographic fast radial gradient orb instead of blur filter */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-50 bg-[radial-gradient(circle_at_center,rgba(130,177,225,1)_0%,transparent_70%)] transition-opacity duration-700 mix-blend-screen" />

          {member.imageUrl ? (
            <img
              src={member.imageUrl}
              alt={member.name}
              className="relative z-10 w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <span className="relative z-10 text-4xl font-display font-bold text-white/40 group-hover:text-white transition-colors duration-300 group-hover:drop-shadow-[0_0_15px_rgba(194,232,255,0.8)] tracking-wider">
              {member.name.split(" ").map(n => n[0]).join("")}
            </span>
          )}
        </div>

        {/* AR Orbiting Ring effect optimized with GPU transforms */}
        <div className="absolute inset-0 rounded-full border border-[#C2E8FF]/0 group-hover:border-[#C2E8FF]/30 group-hover:animate-[spin_4s_linear_infinite] transition-colors duration-500 pointer-events-none transform-gpu" />
        <div className="absolute -inset-[10px] rounded-full border border-dashed border-[#5482B4]/0 group-hover:border-[#5482B4]/20 group-hover:animate-[spin_6s_linear_infinite_reverse] transition-colors duration-500 pointer-events-none transform-gpu" />
      </div>

      <motion.div style={{ transform: "translateZ(30px)" }} className="relative z-10 w-full flex flex-col items-center transform-gpu">
        <h5 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-[#C2E8FF] transition-colors drop-shadow-lg tracking-tight">{member.name}</h5>

        {member.role && (
          <div className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-gradient-to-r from-[#5482B4]/20 via-[#81B1E1]/10 to-[#5482B4]/20 border border-white/10 group-hover:border-[#C2E8FF]/50 group-hover:from-[#5482B4]/40 group-hover:to-[#5482B4]/40 transition-all duration-700 shadow-[inset_0_1px_4px_rgba(255,255,255,0.1)]">
            <p className="text-sm md:text-base font-bold tracking-wider uppercase bg-gradient-to-r from-[#81B1E1] via-[#C2E8FF] to-[#81B1E1] bg-[length:200%_auto] animate-gradient-x bg-clip-text text-transparent group-hover:from-white group-hover:to-white">
              {member.role}
            </p>
          </div>
        )}
      </motion.div>

      {/* AR Scanning Line optimized with translateY */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <motion.div
          animate={{ translateY: ["-10vh", "110vh"] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
          className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#C2E8FF]/40 to-transparent shadow-[0_0_10px_rgba(194,232,255,0.5)] will-change-transform"
        />
      </div>
    </motion.div>
  );
};

export function Execom() {
  const { data: members, isLoading } = useExecom();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const titleY = useSpring(useTransform(scrollYProgress, [0, 0.5], [100, 0]), { stiffness: 100, damping: 30 });
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  const bgY1 = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const bgY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  if (isLoading) return null;

  // Group members by category
  const categories = [
    "Faculty Sponsor",
    "Mentors",
    "Executive Committee",
    "Event Coordinators",
    "Tech Team",
    "Media Team",
    "Web Team",
    "Membership Chair",
    "PR Team"
  ];

  return (
    <section
      id="execom"
      ref={containerRef}
      className="py-32 bg-[#000510] relative overflow-hidden perspective-[2000px] z-0"
    >
      {/* Optimized Cinematic Background Layers with radial gradients instead of mix-blend/blurs */}
      <motion.div
        style={{ y: bgY1 }}
        className="absolute top-0 left-[-10%] w-[40rem] h-[40rem] bg-[radial-gradient(circle_at_center,rgba(84,130,180,0.15)_0%,transparent_60%)] pointer-events-none -z-10 will-change-transform"
      />
      <motion.div
        style={{ y: bgY2 }}
        className="absolute bottom-0 right-[-10%] w-[50rem] h-[50rem] bg-[radial-gradient(circle_at_center,rgba(26,74,124,0.15)_0%,transparent_60%)] pointer-events-none -z-10 will-change-transform"
      />

      {/* Cyberpunk Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="text-center mb-28 relative will-change-transform"
        >
          {/* Glowing orb optimized setup */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-48 bg-[radial-gradient(ellipse_at_center,rgba(84,130,180,0.2)_0%,transparent_60%)] pointer-events-none" />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-block"
          >
            <h2 className="text-[#81B1E1] font-mono font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center justify-center gap-4">
              <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#81B1E1]" />
              The Neural Network
              <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#81B1E1]" />
            </h2>
          </motion.div>

          <h3 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C2E8FF] via-[#00F0FF] to-[#0080FF] drop-shadow-[0_0_15px_rgba(0,184,255,0.4)] tracking-tight pb-2">
            Executive Committee
          </h3>
        </motion.div>

        <div className="space-y-32">
          {categories.map((category) => {
            const categoryMembers = members?.filter(m => m.category === category);
            if (!categoryMembers?.length) return null;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="relative will-change-transform"
              >
                {/* Category Header */}
                <div className="flex justify-center mb-16 relative z-10 w-full">
                  <div className="relative inline-block px-12 py-3">
                    <h4 className="relative text-3xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-[#A0D2FF] drop-shadow-[0_0_20px_rgba(160,210,255,0.7)] text-center tracking-wide">
                      {category}
                    </h4>
                  </div>
                </div>

                <div className={`flex flex-wrap justify-center gap-8 md:gap-10 ${categoryMembers.length === 4 ? 'max-w-[750px] mx-auto' : ''
                  }`}>
                  {categoryMembers.map((member, i) => (
                    <div
                      key={member.id}
                      className={`w-full sm:w-[calc(50%-2rem)] max-w-[320px] ${categoryMembers.length === 4
                        ? 'lg:w-[calc(50%-2.5rem)]'
                        : 'lg:w-[calc(33.333%-2.5rem)]'
                        }`}
                    >
                      <MemberCard member={member} index={i} />
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
