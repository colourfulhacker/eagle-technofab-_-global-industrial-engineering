
import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const values = [
    {
      title: "IS-Code Certification",
      description: "Every asset is engineered in strict accordance with IS 4137 (Cranes) and IS 3938 (Hoists), ensuring M1 to M8 mechanism integrity.",
      icon: "01"
    },
    {
      title: "Real Engineering Expertise",
      description: "Powered by veteran engineers who focus on 'Safety, Satisfaction, and Service' as our primary industrial tenets.",
      icon: "02"
    },
    {
      title: "Foundationless Innovation",
      description: "Our proprietary modular scale designs eliminate costly civil works, delivering immediate ROI for high-throughput logistics.",
      icon: "03"
    }
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-end justify-between mb-24 gap-12">
        <div className="max-w-3xl space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center space-x-4"
          >
            <div className="h-px w-12 bg-blue-500" />
            <span className="text-blue-500 font-black uppercase tracking-[0.4em] text-[10px]">Technical Dominance</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black tracking-tight"
          >
            Standards that <br/> Define Strength.
          </motion.h2>
        </div>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-slate-400 font-light text-xl max-w-sm leading-relaxed"
        >
          Operating a world-class ISO 9001:2015 and ISO 45001:2018 certified manufacturing hub.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-3 gap-1px bg-slate-800 border border-slate-800 rounded-[3rem] overflow-hidden">
        {values.map((v, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group p-16 bg-slate-950 hover:bg-slate-900 transition-all duration-700 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-12 text-8xl font-black text-slate-900 group-hover:text-blue-600/10 transition-colors pointer-events-none">
              {v.icon}
            </div>
            <div className="relative z-10 space-y-8">
              <div className="w-12 h-1 bg-blue-600 group-hover:w-24 transition-all duration-500" />
              <h3 className="text-3xl font-bold tracking-tight leading-tight text-white group-hover:text-blue-400 transition-colors">{v.title}</h3>
              <p className="text-slate-500 font-light leading-relaxed text-lg">{v.description}</p>
              <button className="pt-8 text-blue-500 text-xs font-black uppercase tracking-[0.3em] flex items-center group-hover:translate-x-2 transition-transform">
                Read Compliance Charter
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-32 p-20 bg-gradient-to-br from-blue-700 to-indigo-900 rounded-[4rem] relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-20 group-hover:translate-x-10 transition-transform duration-1000" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="max-w-2xl text-white space-y-6 text-center lg:text-left">
            <h3 className="text-5xl font-black leading-tight tracking-tight">Making Weighing Easy. <br/> Making Engineering Safer.</h3>
            <p className="text-blue-100 text-xl font-light">From 500kg lab scales to 400-ton steel mill duty cranes, we bridge the gap between microscopic accuracy and massive industrial power.</p>
          </div>
          <div className="flex-shrink-0">
             <button className="group px-14 py-6 bg-white text-blue-900 font-black rounded-full hover:shadow-[0_20px_40px_-10px_rgba(255,255,255,0.3)] transition-all flex items-center space-x-3 uppercase tracking-widest text-sm">
               <span>Request Corporate Catalog</span>
               <svg className="w-5 h-5 group-hover:rotate-45 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
             </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Features;
