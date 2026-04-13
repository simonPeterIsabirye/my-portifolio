import { PORTFOLIO_DATA } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <span className="font-display text-xl font-bold tracking-tighter">
            {PORTFOLIO_DATA.name.split(' ').map(n => n[0]).join('')}
          </span>
          <span className="text-white/20 ml-4 text-xs tracking-widest uppercase">
            © {new Date().getFullYear()} All Rights Reserved
          </span>
        </div>
        
        <div className="flex items-center gap-8">
          {["Privacy", "Terms", "Cookies"].map((item) => (
            <a key={item} href="#" className="text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">
              {item}
            </a>
          ))}
          <a href="/admin" className="text-[10px] uppercase tracking-widest text-white/20 hover:text-white transition-colors">
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
