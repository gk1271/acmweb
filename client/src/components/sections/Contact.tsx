import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { MapPin, Phone, Mail, Terminal } from "lucide-react";

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const mapRotateX = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]), { stiffness: 100, damping: 40 });

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-32 relative overflow-hidden bg-[#000510] perspective-[2000px] z-0"
    >
      {/* Sci-Fi Scrollytelling Background Optimized with Radial Gradients */}
      <motion.div
        style={{ y: bgY }}
        className="absolute right-0 bottom-0 w-[50rem] h-[50rem] bg-[radial-gradient(circle_at_center,rgba(84,130,180,0.15)_0%,transparent_60%)] -z-10 pointer-events-none rounded-full will-change-transform"
      />
      <div className="absolute left-[-10%] top-1/4 w-[40rem] h-[40rem] bg-[radial-gradient(circle_at_center,rgba(26,74,124,0.15)_0%,transparent_60%)] -z-10 pointer-events-none rounded-full" />

      {/* Dynamic Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(84,130,180,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(84,130,180,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,#000_10%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center will-change-transform"
        >
          <h2 className="text-[#81B1E1] font-mono font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center justify-center gap-4">
            <Terminal className="w-4 h-4" />
            Establish Connection
          </h2>
          <h3 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#C2E8FF] via-[#00F0FF] to-[#0080FF] drop-shadow-[0_0_15px_rgba(0,184,255,0.4)] tracking-tight pb-2">
            Comm Link Protocol
          </h3>
        </motion.div>

        <div className="max-w-4xl mx-auto flex flex-col gap-16 xl:gap-24 items-center">

          {/* Info & AR Map Centered */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-12 w-full"
          >
            <p className="text-[#81B1E1]/80 text-lg md:text-xl leading-relaxed font-medium text-center max-w-2xl mx-auto">
              Initialize a data transfer regarding membership, upcoming cyber-events, or system partnerships. Our network operators are standing by.
            </p>

            <div className="grid md:grid-cols-3 gap-6 relative">
              {/* Connecting horizontal line */}
              <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-[#5482B4]/50 to-transparent -z-10" />

              {[
                { icon: MapPin, title: "Physical Location", desc: "ASIET, Vidya Bharathi Nagar, Mattoor, Kalady, Ernakulam 683574" },
                { icon: Phone, title: "Voice Comm", desc: "+91 98765 43210" },
                { icon: Mail, title: "Data Stream", desc: "acm@adishankara.ac.in" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-4 group">
                  <div className="relative w-16 h-16 rounded-xl bg-[#010814] border border-[#5482B4]/30 flex items-center justify-center shrink-0 group-hover:border-[#C2E8FF]/50 group-hover:bg-[#5482B4]/10 transition-all duration-300 transform-gpu mx-auto">
                    {/* Radar ping effect */}
                    <div className="absolute inset-0 rounded-xl bg-[#5482B4] opacity-0 group-hover:animate-ping transition-opacity duration-300" />
                    <item.icon className="w-6 h-6 text-[#81B1E1] group-hover:text-white relative z-10 transition-colors" />
                  </div>
                  <div className="pt-2">
                    <h4 className="text-white font-mono text-sm tracking-widest uppercase mb-2 drop-shadow-md">{item.title}</h4>
                    <p className="text-[#81B1E1]/70 leading-relaxed font-medium text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps iFrame - 3D Holographic Display */}
            <motion.div
              style={{ rotateX: mapRotateX, transformStyle: "preserve-3d" }}
              className="relative h-[400px] w-full rounded-3xl overflow-hidden p-1 bg-gradient-to-b from-[#5482B4]/30 to-transparent group cursor-crosshair will-change-transform mt-8"
            >
              <div className="absolute inset-0 bg-[#000510] rounded-3xl m-0.5 overflow-hidden z-0 transform-gpu">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(84,130,180,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(84,130,180,0.2)_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-50 z-10 pointer-events-none group-hover:opacity-20 transition-opacity duration-500" />

                {/* Simulated Radar Overlay */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-[#5482B4]/30 rounded-full z-10 pointer-events-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform-gpu">
                  <div className="w-full h-full border border-[#5482B4]/20 rounded-full animate-ping" />
                  <div className="absolute w-[1px] h-full bg-[#5482B4]/30" />
                  <div className="absolute h-[1px] w-full bg-[#5482B4]/30" />
                </div>

                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3927.426210408544!2d76.43801267490214!3d10.145839289966141!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b08064bd2dbcfdb%3A0x6a0f6797a7e3d8f8!2sAdi%20Shankara%20Institute%20of%20Engineering%20and%20Technology!5e0!3m2!1sen!2sin!4v1709123456789!5m2!1sen!2sin"
                  className="w-full h-full object-cover filter contrast-125 saturate-50 sepia-[.3] hue-rotate-[180deg] invert-[.9] opacity-70 group-hover:opacity-100 group-hover:filter-none transition-all duration-1000 relative z-0 transform-gpu"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
