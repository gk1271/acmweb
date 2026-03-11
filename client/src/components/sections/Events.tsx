import { useState, useRef, MouseEvent as ReactMouseEvent, useCallback } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useEvents, type Event } from "@/hooks/use-acm-data";
import { Calendar, MapPin, Clock, ArrowRight, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";

const EventCard = ({ event, index, onClick }: { event: Event; index: number; onClick: () => void }) => {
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
      onClick={onClick}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      className="glass-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col h-full bg-white/[0.02] border border-white/5 hover:border-[#5482B4]/30 hover:bg-white/[0.04] transition-all duration-500 relative will-change-transform"
    >
      {/* 3D Depth Card Background Layer */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#5482B4]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none transform-gpu"
        style={{ transform: "translateZ(-20px)" }}
      />

      <div className="relative h-48 sm:h-56 overflow-hidden transform-gpu" style={{ transform: "translateZ(30px)" }}>
        {/* Holographic scanning overlay with performant translateY */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 mix-blend-overlay z-20 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ translateY: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-full h-1/2 bg-gradient-to-b from-transparent to-[#C2E8FF]/20 will-change-transform"
          />
        </div>

        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 transform-gpu"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 z-20">
          <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-[#C2E8FF] border border-[#5482B4]/40 text-xs font-semibold rounded-full shadow-[0_0_10px_rgba(84,130,180,0.3)]">
            {event.category}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col relative z-20 transform-gpu" style={{ transform: "translateZ(40px)" }}>
        <h4 className="text-xl font-bold text-white mb-4 line-clamp-2 group-hover:text-[#C2E8FF] transition-colors drop-shadow-md">
          {event.title}
        </h4>
        <div className="space-y-3 mt-auto text-sm text-[#81B1E1]/80">
          <div className="flex items-center gap-2 group-hover:text-white transition-colors">
            <Calendar className="w-4 h-4 text-[#5482B4] group-hover:text-[#C2E8FF]" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2 group-hover:text-white transition-colors">
            <MapPin className="w-4 h-4 text-[#5482B4] group-hover:text-[#C2E8FF]" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export function Events() {
  const { data: events, isLoading } = useEvents();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const scaleText = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);

  if (isLoading) {
    return (
      <section id="events" className="py-32 bg-[#000510]">
        <div className="max-w-7xl mx-auto px-6 text-center text-[#5482B4] animate-pulse font-mono tracking-widest">
          INITIALIZING_EVENTS...
        </div>
      </section>
    );
  }

  return (
    <section id="events" ref={containerRef} className="py-32 relative overflow-hidden bg-[#000510] perspective-[2000px] z-0">
      {/* Optimized Scrollytelling Parallax Background Elements */}
      <motion.div
        style={{ y: bgY }}
        className="absolute left-[10%] top-1/2 w-[40rem] h-[40rem] bg-[radial-gradient(circle_at_center,rgba(84,130,180,0.1)_0%,transparent_60%)] pointer-events-none -z-10 will-change-transform"
      />
      <div className="absolute right-[5%] bottom-[10%] w-[30rem] h-[30rem] bg-[radial-gradient(circle_at_center,rgba(194,232,255,0.08)_0%,transparent_60%)] pointer-events-none -z-10" />

      {/* AR Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(84,130,180,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(84,130,180,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 flex flex-col items-center justify-center relative text-center">
          <motion.div style={{ opacity: opacityText, scale: scaleText }} className="relative will-change-transform flex flex-col items-center">
            {/* Glowing Orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[radial-gradient(circle_at_center,rgba(84,130,180,0.3)_0%,transparent_70%)] pointer-events-none" />

            <h2 className="text-[#81B1E1] font-mono font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center justify-center gap-4">
              <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#81B1E1]" />
              Discover
              <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#81B1E1]" />
            </h2>
            <h3 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C2E8FF] via-[#00F0FF] to-[#0080FF] drop-shadow-[0_0_15px_rgba(0,184,255,0.4)] tracking-tight pb-2">
              Events
            </h3>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-[#C2E8FF] hover:bg-white/10 hover:border-[#5482B4]/50 hover:text-white flex items-center gap-3 font-medium transition-all duration-300 group shadow-[0_0_20px_rgba(0,0,0,0.5)] backdrop-blur-md will-change-transform"
          >
            View All Past Events
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
          {events?.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} onClick={() => setSelectedEvent(event)} />
          ))}
        </div>
      </div>

      {/* AR Modal Interface - Keep backdrop-blur as it's not during scroll */}
      <Dialog.Root open={!!selectedEvent} onOpenChange={(open) => !open && setSelectedEvent(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-[#000510]/80 backdrop-blur-md z-[100] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 transition-all duration-300" />
          <Dialog.Content className="fixed left-[50%] top-[50%] z-[110] w-full max-w-3xl translate-x-[-50%] translate-y-[-50%] border border-[#5482B4]/30 bg-[#010814]/95 p-0 shadow-[0_0_50px_rgba(84,130,180,0.2)] duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-105 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-3xl overflow-hidden backdrop-blur-xl">

            {/* Holographic scanning line across modal optimized */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
              <motion.div
                animate={{ translateY: ["-100%", "500%"] }}
                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#C2E8FF]/20 to-transparent absolute shadow-[0_0_15px_rgba(194,232,255,0.3)] will-change-transform"
              />
            </div>

            {selectedEvent && (
              <>
                <div className="relative h-72 w-full overflow-hidden group">
                  <div className="absolute inset-0 bg-black/40 z-10" />
                  <img src={selectedEvent.imageUrl} alt={selectedEvent.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 transform-gpu" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#010814] via-[#010814]/50 to-transparent z-20" />

                  <Dialog.Close className="absolute top-4 right-4 p-3 bg-black/40 backdrop-blur-md rounded-full text-white/70 hover:text-white hover:bg-white/20 border border-white/10 transition-all duration-300 z-30 transform-gpu">
                    <X className="w-5 h-5" />
                  </Dialog.Close>

                  <div className="absolute bottom-6 left-8 z-30 transform-gpu">
                    <span className="px-4 py-1.5 bg-[#5482B4]/20 border border-[#5482B4]/50 backdrop-blur-md text-[#C2E8FF] text-xs font-mono font-bold tracking-wider uppercase rounded-full mb-4 inline-block shadow-[0_0_15px_rgba(84,130,180,0.4)]">
                      {selectedEvent.category}
                    </span>
                    <Dialog.Title className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
                      {selectedEvent.title}
                    </Dialog.Title>
                  </div>
                </div>

                <div className="p-8 md:p-10 pt-4 relative z-20">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-[#5482B4]/30 transition-colors">
                      <div className="p-3 bg-gradient-to-br from-[#5482B4]/20 to-transparent rounded-xl border border-[#5482B4]/20">
                        <Calendar className="w-5 h-5 text-[#C2E8FF]" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#81B1E1]/60 font-mono mb-1">Date</p>
                        <p className="font-semibold text-white text-sm">{selectedEvent.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-[#5482B4]/30 transition-colors">
                      <div className="p-3 bg-gradient-to-br from-[#5482B4]/20 to-transparent rounded-xl border border-[#5482B4]/20">
                        <Clock className="w-5 h-5 text-[#C2E8FF]" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#81B1E1]/60 font-mono mb-1">Time</p>
                        <p className="font-semibold text-white text-sm">{selectedEvent.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-[#5482B4]/30 transition-colors col-span-2 md:col-span-1">
                      <div className="p-3 bg-gradient-to-br from-[#5482B4]/20 to-transparent rounded-xl border border-[#5482B4]/20">
                        <MapPin className="w-5 h-5 text-[#C2E8FF]" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#81B1E1]/60 font-mono mb-1">Location</p>
                        <p className="font-semibold text-white text-sm line-clamp-1">{selectedEvent.location}</p>
                      </div>
                    </div>
                  </div>

                  <Dialog.Description className="text-[#81B1E1]/80 leading-relaxed mb-10 text-base md:text-lg">
                    {selectedEvent.description}
                  </Dialog.Description>

                  <div className="flex flex-col sm:flex-row justify-end gap-4 border-t border-white/5 pt-8 transform-gpu">
                    <button className="px-8 py-3 rounded-full text-[#C2E8FF] font-medium bg-white/5 hover:bg-white/10 transition-all border border-transparent hover:border-white/10 text-center">
                      Share Event
                    </button>
                    <button className="px-8 py-3 rounded-full bg-gradient-to-r from-[#5482B4] to-[#81B1E1] text-[#000510] font-bold hover:scale-105 hover:shadow-[0_0_30px_rgba(84,130,180,0.5)] transition-all duration-300 text-center transform-gpu">
                      Register Now
                    </button>
                  </div>
                </div>
              </>
            )}

          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

    </section>
  );
}
