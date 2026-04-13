import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/lib/constants";
import { Code2, BrainCircuit, Cpu, ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FloatingCube } from "./FloatingCube";

const ICON_MAP: Record<string, any> = {
  Code2,
  BrainCircuit,
  Cpu,
};

export function Services({ services }: { services?: any[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const data = services || PORTFOLIO_DATA.services;

  useEffect(() => {
    if (sectionRef.current) {
      const items = sectionRef.current.querySelectorAll(".service-item");
      items.forEach((item, i) => {
        gsap.fromTo(item,
          { opacity: 0, x: i % 2 === 0 ? -100 : 100, skewX: i % 2 === 0 ? -10 : 10 },
          {
            opacity: 1,
            x: 0,
            skewX: 0,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: {
              trigger: item,
              start: "top bottom-=50",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }
  }, [data]);

  return (
    <section id="services" ref={sectionRef} className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-4 space-y-8 sticky top-32 h-fit">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[10px] uppercase tracking-[0.5em] text-primary font-black"
            >
              Expertise
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-7xl font-display font-black tracking-tighter leading-none text-white"
            >
              SOLUTIONS <br />
              <span className="text-primary">THAT SCALE.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-white text-lg font-medium leading-relaxed max-w-xs"
            >
              Bridging the gap between complex engineering and intuitive user experiences.
            </motion.p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {data.map((service, index) => {
              const Icon = ICON_MAP[service.icon];
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="service-item group relative p-12 rounded-none bg-black border-4 border-white hover:border-primary transition-all duration-500 overflow-hidden"
                >
                  <div className="relative z-10 flex flex-col md:flex-row gap-12 items-start md:items-center">
                    <div className="p-6 rounded-none bg-white text-black group-hover:bg-primary group-hover:text-black transition-all duration-500">
                      <Icon size={40} strokeWidth={2} />
                    </div>
                    
                    <div className="flex-1 space-y-4">
                      <h3 className="text-3xl font-display font-black tracking-tight text-white uppercase">{service.title}</h3>
                      <p className="text-white text-lg font-medium leading-relaxed max-w-xl group-hover:text-primary transition-colors">
                        {service.description}
                      </p>
                    </div>
                    
                    <div className="hidden md:block opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                      <ArrowRight size={32} className="text-primary" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

