import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function AboutVideo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [-5, 0]);

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <motion.div 
        style={{ scale, opacity, rotate }}
        className="relative aspect-video md:aspect-[21/9] rounded-[3rem] overflow-hidden glass group"
      >
        {/* Video Background Placeholder */}
        <div className="absolute inset-0 bg-black/60 z-10" />
        
        <img 
          src="https://picsum.photos/seed/portfolio-video/1920/1080?blur=4" 
          alt="About Video Background"
          className="absolute inset-0 w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[3s] ease-out"
          referrerPolicy="no-referrer"
        />

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8 max-w-4xl"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass border-white/5 text-[10px] font-medium tracking-[0.3em] uppercase text-white/60">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Introductory Film
            </div>

            <h2 className="text-4xl md:text-7xl font-display font-bold tracking-tighter leading-[0.9]">
              ENGINEERING <br /> <span className="text-white/20">WITH SOUL.</span>
            </h2>
            
            <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed max-w-2xl mx-auto">
              Beyond the logic of code lies the emotion of experience. I build digital ecosystems that don't just function—they resonate.
            </p>
            
            {/* Advanced Play Button */}
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-28 h-28 rounded-full glass flex items-center justify-center group/btn"
            >
              <div className="absolute inset-0 rounded-full border border-white/20 animate-[ping_3s_infinite]" />
              <div className="absolute inset-2 rounded-full border border-white/10 animate-[ping_4s_infinite_1s]" />
              
              <div className="w-0 h-0 border-t-[14px] border-t-transparent border-l-[24px] border-l-white border-b-[14px] border-b-transparent ml-2 group-hover:scale-110 transition-transform" />
            </motion.button>
          </motion.div>
        </div>

        {/* Timecode overlay */}
        <div className="absolute bottom-12 left-12 z-30 hidden md:flex items-center gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-[8px] uppercase tracking-[0.3em] text-white/40">Duration</span>
            <span className="text-xs font-mono text-white/80 tracking-widest">00:45:00</span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex flex-col gap-1">
            <span className="text-[8px] uppercase tracking-[0.3em] text-white/40">Format</span>
            <span className="text-xs font-mono text-white/80 tracking-widest">4K • RAW</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
