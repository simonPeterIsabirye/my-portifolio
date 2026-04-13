import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/lib/constants";
import { ArrowUpRight, Github } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Projects({ projects }: { projects?: any[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const data = projects || PORTFOLIO_DATA.projects;

  useEffect(() => {
    if (sectionRef.current) {
      const cards = sectionRef.current.querySelectorAll(".project-card");
      cards.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 100, rotateX: -15, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top bottom-=50",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }
  }, [data]);

  return (
    <section id="projects" ref={sectionRef} className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-24">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[10px] uppercase tracking-[0.5em] text-primary font-black"
            >
              Selected Works
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-display font-black tracking-tighter text-white"
            >
              CRAFTED <br />
              <span className="text-primary">EXPERIENCES.</span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-xs text-white text-lg font-medium leading-relaxed"
          >
            A collection of high-end digital solutions, from AI-driven platforms to elite web experiences.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {data.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`project-card group relative rounded-none overflow-hidden bg-black border-4 border-white hover:border-primary transition-all duration-500 ${
                index === 0 ? "md:col-span-8 md:row-span-2 aspect-video md:aspect-auto" : 
                index === 1 ? "md:col-span-4 aspect-square" :
                index === 2 ? "md:col-span-4 aspect-square" :
                "md:col-span-12 aspect-video"
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-0 transition-transform duration-500">
                <div className="flex justify-between items-end">
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      {project.tags?.map(tag => (
                        <span key={tag} className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-none bg-primary text-black font-black">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-display font-black tracking-tight text-white uppercase">{project.title}</h3>
                    <p className="max-w-sm text-lg text-white font-medium line-clamp-2 group-hover:line-clamp-none transition-all duration-500 group-hover:text-primary">
                      {project.description}
                    </p>
                  </div>
                  
                  <div className="flex gap-3">
                    <a href={project.github} className="p-4 rounded-none bg-white text-black hover:bg-primary transition-all duration-500 border-2 border-white">
                      <Github size={24} />
                    </a>
                    <a href={project.link} className="p-4 rounded-none bg-primary text-black hover:scale-110 transition-all duration-500 border-2 border-primary">
                      <ArrowUpRight size={24} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

