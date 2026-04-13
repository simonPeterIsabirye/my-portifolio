import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "@/lib/constants";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Connect({ settings }: { settings?: any }) {
  const data = settings || PORTFOLIO_DATA;
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50, skewY: 5 },
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top bottom-=100",
          }
        }
      );
    }
  }, []);

  return (
    <section id="connect" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center space-y-24">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.5em] text-primary font-black"
          >
            Get in touch
          </motion.div>
          <h2
            ref={titleRef}
            className="text-7xl md:text-[10vw] font-display font-black tracking-tighter leading-none text-white"
          >
            LET'S <br />
            <span className="text-primary">CONNECT.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: "Email", value: "hello@example.com", icon: Mail, link: "mailto:hello@example.com" },
            { label: "LinkedIn", value: "Simon Peter", icon: Linkedin, link: data.linkedin },
            { label: "GitHub", value: "isabirye-sp", icon: Github, link: data.github },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Magnetic strength={0.1}>
                <a 
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group block p-12 rounded-none bg-black border-4 border-white hover:border-primary transition-all duration-500 text-left"
                >
                  <div className="flex justify-between items-start mb-12">
                    <div className="p-4 rounded-none bg-white text-black group-hover:bg-primary group-hover:text-black transition-all duration-500">
                      <item.icon size={24} />
                    </div>
                    <ArrowUpRight size={24} className="text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase tracking-widest text-white font-black">{item.label}</p>
                    <p className="text-xl font-display font-black text-white uppercase">{item.value}</p>
                  </div>
                </a>
              </Magnetic>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-24 border-t-4 border-white"
        >
          <p className="text-white text-[10px] uppercase tracking-[0.5em] font-black">
            © {new Date().getFullYear()} Elite Portfolio. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

