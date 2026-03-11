import { Link } from "react-scroll";
import logoImage from "@assets/Frame_2__2___1_-removebg-preview.png";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#011025] py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">

        <div className="flex items-center gap-3">
          <img src={logoImage} alt="Logo" className="w-10 h-10 rounded-xl" />
          <div>
            <span className="font-display font-bold text-lg text-white block">ASIET ACM</span>
            <span className="text-xs text-blue-100/50">Student Chapter</span>
          </div>
        </div>

        <div className="text-blue-100/50 text-sm text-center md:text-left">
          © {new Date().getFullYear()} ASIET ACM Student Chapter. All rights reserved.
        </div>

        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition">
            IG
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition">
            LI
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition">
            TW
          </a>
        </div>
      </div>
    </footer>
  );
}
