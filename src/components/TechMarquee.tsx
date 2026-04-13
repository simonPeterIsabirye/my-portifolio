import { motion } from "motion/react";

const TECH_STACK = [
  "React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", 
  "Node.js", "Python", "TensorFlow", "PyTorch", "OpenAI", "Gemini",
  "PostgreSQL", "Redis", "Docker", "AWS", "Google Cloud"
];

export function TechMarquee() {
  return (
    <div className="py-12 border-y border-white/5 overflow-hidden bg-white/[0.01]">
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center pr-12"
        >
          {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
            <div key={i} className="flex items-center gap-12">
              <span className="text-2xl md:text-4xl font-display font-black text-white/10 hover:text-white/40 transition-colors cursor-default uppercase tracking-tighter">
                {tech}
              </span>
              <div className="w-2 h-2 rounded-full bg-white/10" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
