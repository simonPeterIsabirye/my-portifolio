import { motion } from "motion/react";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { PORTFOLIO_DATA } from "@/lib/constants";
import { Magnetic } from "./Magnetic";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-6 ${
        scrolled ? "bg-background/60 backdrop-blur-3xl border-b border-white/10 py-4 shadow-[0_8px_40px_rgba(0,0,0,0.8)]" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Magnetic strength={0.2}>
            <a href="#" className="font-display text-2xl font-black tracking-tighter group text-white">
              <span className="inline-block group-hover:-rotate-12 transition-transform duration-500">S</span>
              <span className="inline-block group-hover:rotate-12 transition-transform duration-500">P</span>
              <span className="inline-block group-hover:-rotate-12 transition-transform duration-500">I</span>
            </a>
          </Magnetic>
          <div className="hidden md:block w-px h-4 bg-white/20 mx-2" />
          <div className="hidden md:flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
            <span className="text-[8px] uppercase tracking-[0.3em] text-white/60 font-medium">Online</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {["Services", "Projects", "About", "Connect"].map((item) => (
            <div key={item}>
              <Magnetic strength={0.1}>
                <a 
                  href={`#${item.toLowerCase()}`}
                  className="group relative text-[10px] font-bold uppercase tracking-[0.3em] text-white/60 hover:text-white transition-colors"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-500 group-hover:w-full shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
                </a>
              </Magnetic>
            </div>
          ))}
          
          <div className="flex items-center gap-6 ml-6 pl-6 border-l border-white/20">
            <Magnetic strength={0.2}>
              <a href={PORTFOLIO_DATA.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-all hover:scale-110">
                <Github size={18} strokeWidth={1.5} />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a href={PORTFOLIO_DATA.linkedin} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-all hover:scale-110">
                <Linkedin size={18} strokeWidth={1.5} />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white/60 hover:text-white transition-colors" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b border-white/5 overflow-hidden md:hidden"
        >
          <div className="flex flex-col p-12 gap-8">
            {["Services", "Projects", "About", "Connect"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="text-4xl font-display font-bold tracking-tighter hover:text-white/40 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
