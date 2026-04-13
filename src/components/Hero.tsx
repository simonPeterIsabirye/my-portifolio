import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Play, Pause } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { TextReveal } from "./TextReveal";
import { Magnetic } from "./Magnetic";
import { ThreeScene } from "./ThreeScene";
import gsap from "gsap";

export function Hero({ settings }: { settings?: any }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const data = settings || PORTFOLIO_DATA;

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(titleRef.current.querySelectorAll("span"), 
        { 
          y: 100, 
          opacity: 0,
          rotateX: -90,
        },
        { 
          y: 0, 
          opacity: 1, 
          rotateX: 0,
          duration: 1.2, 
          stagger: 0.1,
          ease: "expo.out", 
          delay: 0.5 
        }
      );
    }
  }, []);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <video
          ref={videoRef}
          src={data.hero_video || "https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-background-with-blue-lines-31745-large.mp4"}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${isPlaying ? "opacity-30" : "opacity-0"}`}
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        <div className="lg:col-span-8 space-y-12 text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 w-fit px-4 py-2 rounded-full border-2 border-primary bg-black text-[10px] font-bold tracking-[0.3em] uppercase text-primary"
          >
            <Sparkles size={12} className="text-primary animate-pulse" />
            Available for elite partnerships
          </motion.div>

          <div className="relative">
            <h1 
              ref={titleRef}
              className="text-[12vw] md:text-[8vw] font-display font-black tracking-tighter leading-[0.85] text-white"
            >
              <span className="inline-block">CRAFTING</span> <br />
              <span className="text-primary italic font-light inline-block">DIGITAL</span> <br />
              <span className="inline-block">ELITE.</span>
            </h1>
          </div>

          <div className="space-y-8">
            <TextReveal 
              text={data.bio} 
              className="max-w-xl text-lg md:text-xl text-white font-medium leading-relaxed"
              delay={1}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex flex-col sm:flex-row items-center gap-6"
            >
              <Magnetic strength={0.1}>
                <Button size="lg" className="h-20 px-12 rounded-none bg-primary text-black hover:bg-primary/90 group transition-all duration-500 hover:scale-105 active:scale-95 text-lg font-black uppercase tracking-widest border-4 border-primary">
                  Explore Work
                  <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Magnetic>
              
              <Magnetic strength={0.1}>
                <Button 
                  onClick={toggleVideo}
                  variant="outline" 
                  size="lg" 
                  className="h-20 px-12 rounded-none border-4 border-white text-white hover:bg-white hover:text-black transition-all text-lg font-black uppercase tracking-widest gap-3"
                >
                  {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                  {isPlaying ? "Pause Background" : "Play Background"}
                </Button>
              </Magnetic>
            </motion.div>
          </div>
        </div>

        <div className="lg:col-span-4 hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden glass border-white/10 group"
          >
            <img 
              src="https://picsum.photos/seed/professional/800/1000" 
              alt="Professional"
              className="hero-image w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            
            {/* Floating Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="absolute bottom-8 left-8 right-8 p-6 glass border-white/10 rounded-xl backdrop-blur-md"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Experience</p>
                  <p className="text-2xl font-display font-bold">5+ Years</p>
                </div>
                <div className="w-px h-8 bg-white/10" />
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Projects</p>
                  <p className="text-2xl font-display font-bold">50+</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[8px] uppercase tracking-[0.5em] text-white/20 font-medium">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  );
}

