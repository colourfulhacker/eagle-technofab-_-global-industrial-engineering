
import React from 'react';
import { motion } from 'framer-motion';
import teamImg from '../assets/team_meeting.png';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-center gap-24 mb-32">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="lg:w-1/2 relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] group">
            <img
              src={teamImg}
              alt="Eagle Technofab Engineering Team"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-transparent transition-colors duration-500" />
          </div>
          <div className="absolute -bottom-10 -right-10 w-full h-full border border-slate-200 rounded-3xl -z-10" />

          <div className="absolute top-1/2 -right-12 -translate-y-1/2 glass p-10 rounded-[2.5rem] shadow-2xl w-80 text-center border border-white/50 hidden lg:block">
            <p className="text-5xl font-black text-blue-600 mb-2 tracking-tighter">IS</p>
            <p className="text-slate-900 text-[10px] font-black uppercase tracking-[0.2em]">Indian Standards Compliant</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="lg:w-1/2 space-y-10"
        >
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="h-px w-12 bg-blue-600" />
              <h4 className="text-blue-600 font-black uppercase tracking-[0.3em] text-xs">About Eagle Technofab LLP</h4>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-slate-950 leading-[1.1] tracking-tight text-balance">
              Professionally Managed <br className="hidden md:block" /> Engineering Solutions.
            </h2>
          </div>

          <div className="space-y-8 text-slate-600 leading-relaxed text-lg font-light">
            <p>
              <strong className="font-bold text-slate-950">Eagle Technofab LLP</strong> is a professionally managed engineering and manufacturing company specializing in heavy-duty material handling equipment and customized engineering solutions.
            </p>
            <p>
              As part of the <strong className="text-blue-600">EAGLE Group of Companies</strong>, we deliver robust, reliable, and application-specific products designed to meet the demanding requirements of industrial and infrastructure sectors. Our solutions are engineered in compliance with <strong className="font-bold">Indian Standards (IS)</strong> and supported by experienced engineering teams.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {[
              { title: "Compliance", desc: "Designed to IS 4137, IS 3938, IS 807 standards.", icon: "Standards" },
              { title: "Strength", desc: "Focus on safety, performance, and long service life.", icon: "Reliability" }
            ].map((item, i) => (
              <div key={i} className="group p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-600/30 transition-all duration-500">
                <span className="block text-xs font-black text-blue-600 uppercase tracking-widest mb-3">{item.icon}</span>
                <h5 className="font-bold text-slate-950 text-xl mb-2 tracking-tight">{item.title}</h5>
                <p className="text-sm text-slate-500 font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="py-16 border-t border-slate-200">
        <h3 className="text-center text-3xl font-black text-slate-950 mb-12">Industries Served</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {['Steel Plants & Rolling Mills', 'Cement Plants', 'Petrochemical & Process', 'Ports & Container Terminals', 'Power Plants', 'Heavy Engineering', 'Infrastructure', 'Warehousing'].map(ind => (
            <div key={ind} className="bg-slate-50 p-6 rounded-xl text-center hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-slate-100">
              <p className="font-bold text-slate-800 text-sm">{ind}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
