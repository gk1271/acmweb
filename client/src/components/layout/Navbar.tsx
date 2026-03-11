import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import logoImage from "@assets/Frame_2__2___1_-removebg-preview.png";

const NAV_LINKS = [
  { name: "Home", to: "home" },
  { name: "About", to: "about" },
  { name: "Membership", to: "membership" },
  { name: "Events", to: "events" },
  { name: "Execom", to: "execom" },
  { name: "Contact", to: "contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "py-3 bg-[#011025]/80 backdrop-blur-xl border-b border-white/10 shadow-lg" : "py-6 bg-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link
            to="home"
            smooth={true}
            duration={800}
            className="cursor-pointer flex items-center gap-3 group"
          >
            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-white/10 p-1 backdrop-blur-md border border-white/20 group-hover:border-[#5482B4] transition-colors">
              <img src={logoImage} alt="ASIET ACM Logo" className="w-full h-full object-contain rounded-lg" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-[#C2E8FF] transition-colors hidden sm:block">
              ASIET <span className="text-[#5482B4]">ACM</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                smooth={true}
                duration={800}
                offset={-80}
                spy={true}
                activeClass="text-[#C2E8FF] font-semibold after:scale-x-100"
                className="relative cursor-pointer text-sm font-medium text-white/70 hover:text-white transition-colors py-2 
                           after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 
                           after:bg-[#5482B4] after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#011025]/90 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col h-full p-6">
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-3">
                  <img src={logoImage} alt="Logo" className="w-8 h-8 rounded-md" />
                  <span className="font-display font-bold text-lg text-white">ASIET ACM</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-full bg-white/10 text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      to={link.to}
                      smooth={true}
                      duration={800}
                      offset={-80}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between text-2xl font-display font-medium text-white/80 hover:text-white border-b border-white/10 pb-4"
                    >
                      {link.name}
                      <ChevronRight className="w-5 h-5 opacity-50" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
