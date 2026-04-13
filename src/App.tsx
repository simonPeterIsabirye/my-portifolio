/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Lenis from "lenis";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { AboutVideo } from "./components/AboutVideo";
import { Services } from "./components/Services";
import { Projects } from "./components/Projects";
import { Connect } from "./components/Connect";
import { Footer } from "./components/Footer";
import { TechMarquee } from "./components/TechMarquee";
import { CustomCursor } from "./components/CustomCursor";
import { Preloader } from "./components/Preloader";
import { ScrollProgress } from "./components/ScrollProgress";
import { AdminDashboard } from "./components/Admin/Dashboard";
import { AdminLogin } from "./components/Admin/Login";
import { fetchPortfolioData } from "./lib/api";
import { AnimatePresence } from "motion/react";

import { Cinematic3D } from "./components/Cinematic3D";

function MainContent({ data }: { data: any }) {
  if (!data) return null;
  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-x-hidden">
      <Cinematic3D />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      
      <main className="relative z-10">
        <Hero settings={data.settings} />
        
        <div className="relative bg-black">
          <TechMarquee />
          <Services services={data.services} />
          
          <div className="py-24 flex justify-center">
            <div className="w-px h-32 bg-gradient-to-b from-white/20 to-transparent" />
          </div>
          
          <AboutVideo />
          
          <div className="py-24 flex justify-center">
            <div className="w-px h-32 bg-gradient-to-b from-white/20 to-transparent" />
          </div>
          
          <Projects projects={data.projects} />
          <Connect settings={data.settings} />
        </div>
      </main>

      <Footer />

      {/* Global Background Noise/Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* Vignette */}
      <div className="fixed inset-0 pointer-events-none z-[90] bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
      
      {/* Ambient Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    fetchPortfolioData()
      .then(setData)
      .catch(console.error)
      .finally(() => {
        setTimeout(() => setLoading(false), 2000);
      });
  }, []);

  return (
    <Router>
      <AnimatePresence mode="wait">
        {loading ? (
          <Preloader key="preloader" />
        ) : (
          <Routes>
            <Route path="/" element={<MainContent data={data} />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route 
              path="/admin/*" 
              element={
                localStorage.getItem("admin_token") ? (
                  <AdminDashboard />
                ) : (
                  <Navigate to="/admin/login" replace />
                )
              } 
            />
          </Routes>
        )}
      </AnimatePresence>
    </Router>
  );
}





