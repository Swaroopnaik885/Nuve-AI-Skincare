/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Apple } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F8F8] p-4 lg:p-8 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[1400px] min-h-[85vh] bg-white rounded-[3rem] shadow-2xl overflow-hidden relative flex flex-col"
      >
        {/* Background Glow */}
        <div className="absolute inset-0 nuve-glow pointer-events-none" />

        {/* Navigation */}
        <nav className="relative z-10 px-8 lg:px-12 py-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-full h-full text-[#B8A9FF]" fill="currentColor">
                <path d="M12 2L14.5 9H21L15.5 13.5L18 21L12 16.5L6 21L8.5 13.5L3 9H9.5L12 2Z" />
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight">Nuvé</span>
          </div>

          <div className="hidden lg:flex items-center gap-10 text-sm font-medium text-brand-dark/80">
            {["Explore", "Your Skin", "Transformations", "AI Guidance", "Philosophy"].map((item) => (
              <a key={item} href="#" className="hover:text-brand-dark transition-colors">{item}</a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="px-6 py-2.5 border border-brand-dark/20 rounded-full text-sm font-semibold hover:bg-gray-50 transition-colors">
              Contact Us
            </button>
            <button className="bg-brand-dark text-white px-5 py-2.5 rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity">
              <Apple size={18} fill="currentColor" />
              <div className="text-left leading-none">
                <p className="text-[8px] uppercase opacity-70">Download on the</p>
                <p className="text-sm font-bold">App Store</p>
              </div>
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="relative z-10 flex-1 px-8 lg:px-24 flex flex-col lg:flex-row items-center justify-between py-12 lg:py-0">
          
          {/* Left Content */}
          <div className="max-w-xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-gray-100 rounded-full px-4 py-2 mb-12 shadow-sm"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/40/40`} 
                    alt="User" 
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-brand-gray">Trusted by <span className="text-brand-dark font-bold">9,919+ users</span></span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-6xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight mb-8"
            >
              Unlock <br />
              your skin's <br />
              potential.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-brand-gray max-w-sm mb-10 leading-relaxed"
            >
              Our AI scans your face and shows what can be improved
            </motion.p>

            <motion.button 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#EBE8FF] text-brand-dark px-10 py-4 rounded-2xl font-bold hover:bg-[#DED9FF] transition-colors shadow-sm mb-10"
            >
              Analyze Skin
            </motion.button>
          </div>

          {/* Right Stats */}
          <div className="mt-20 lg:mt-0 flex flex-col gap-12">
            {[
              { 
                icon: (
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-brand-dark/20" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2L15 8L21 9L16.5 14L18 20L12 17L6 20L7.5 14L3 9L9 8L12 2Z" />
                    <circle cx="12" cy="11" r="3" />
                  </svg>
                ),
                value: "95%",
                label: "accurate skin analysis"
              },
              { 
                icon: (
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-brand-dark/20" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="8" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 4V8M12 16V20M4 12H8M16 12H20" />
                  </svg>
                ),
                value: "30+",
                label: "skin concerns analyzed"
              },
              { 
                icon: (
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-brand-dark/20" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <path d="M4 10H20M10 4V20" />
                  </svg>
                ),
                value: "7-day",
                label: "personalized routine"
              }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + (i * 0.1) }}
                className="flex items-center gap-6"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-3xl font-bold leading-none mb-1">{stat.value}</p>
                  <p className="text-xs text-brand-gray uppercase tracking-wider font-medium">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </main>

        {/* Decorative elements */}
        <div className="absolute bottom-12 right-12 opacity-10 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-24 h-24">
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
            <path d="M50 10V90M10 50H90" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
