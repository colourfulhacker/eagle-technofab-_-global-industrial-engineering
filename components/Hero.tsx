
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero_crane.png';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020617]" aria-labelledby="hero-title">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src={heroImg}
          alt="Heavy Industrial Crane Facility"
          className="w-full h-full object-cover mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-[#020617]" />
      </div>

      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" aria-hidden="true"
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 mb-8 border border-blue-400/20 rounded-full bg-blue-500/5 backdrop-blur-xl"
          >
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-blue-300 text-[10px] font-bold tracking-[0.25em] uppercase">Eagle Technofab LLP</span>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tight mb-8 leading-[1.1] text-balance"
          >
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-white">Excellence.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="max-w-3xl mx-auto text-lg md:text-xl text-slate-300 font-light mb-14 leading-relaxed"
          >
            Specializing in heavy-duty engineering solutions and customized material handling equipment for industrial and infrastructure sectors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/products" className="group relative px-10 py-5 bg-white text-slate-950 font-black rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl shadow-blue-500/10 flex items-center overflow-hidden">
              <span className="relative z-10 uppercase tracking-widest text-sm">Explore Capabilities</span>
              <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
            <Link to="/about" className="px-10 py-5 border border-white/20 hover:border-white/50 text-white font-black rounded-full transition-all duration-300 backdrop-blur-sm uppercase tracking-widest text-sm focus:bg-white/10">
              Our Legacy
            </Link>
          </motion.div>
        </div>

        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-16 max-w-6xl mx-auto">
          {[
            { label: "Crane Capacity", val: "400T+" },
            { label: "Legacy Projects", val: "12k+" },
            { label: "Manufacturing Space", val: "150k sqft" },
            { label: "Safety Rating", val: "ISO Certified" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 + i * 0.1 }}
              className="text-center group border-l border-white/5 pl-8"
            >
              <p className="text-4xl font-black text-white mb-2 tracking-tighter group-hover:text-blue-400 transition-colors">{stat.val}</p>
              <p className="text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
