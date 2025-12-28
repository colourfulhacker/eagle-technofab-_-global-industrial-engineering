
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-32">
        <div className="space-y-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="h-px w-12 bg-blue-600" />
              <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px]">Strategic Channel</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-950 tracking-tight leading-[1.1]">Get in Touch.</h2>
            <p className="text-slate-500 text-xl font-light leading-relaxed max-w-lg">
              Partner with EAGLE for technical consulting that bridges the gap between ambitious industrial scale and engineering feasibility.
            </p>
          </div>

          <div className="space-y-12">
            {[
              {
                label: "Registered Office",
                val: "302, Ashoka, Stadium Road, Ahmedabad-380014, Gujarat.",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              },
              {
                label: "Manufacturing Works",
                val: "Survey No. 28, Kadadara Road, Gandhinagar, Gujarat.",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              },
              {
                label: "Corporate Liaison",
                val: "info@eagletechnofab.com | +91-79-26442805",
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              }
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-8 group">
                <div className="w-16 h-16 bg-slate-950 text-white rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors duration-500 shadow-xl shadow-slate-950/10">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
                </div>
                <div className="pt-2">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{item.label}</h5>
                  <p className="text-slate-950 font-bold text-xl leading-snug max-w-sm">{item.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-950 p-16 rounded-[4rem] shadow-2xl relative overflow-hidden group"
        >
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

          <form className="space-y-10 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <h3 className="text-white text-3xl font-black tracking-tight">Project Inquiry</h3>
              <p className="text-slate-400 text-sm font-light">Secure channel for high-level corporate specifications.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Full Name</label>
                <input type="text" className="w-full px-0 py-3 bg-transparent border-b border-slate-800 text-white focus:outline-none focus:border-blue-600 transition-all placeholder:text-slate-700" placeholder="A. Adani" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Corporate Email</label>
                <input type="email" className="w-full px-0 py-3 bg-transparent border-b border-slate-800 text-white focus:outline-none focus:border-blue-600 transition-all placeholder:text-slate-700" placeholder="engineering@corp.com" />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Project Type</label>
              <select className="w-full px-0 py-3 bg-transparent border-b border-slate-800 text-slate-400 focus:outline-none focus:border-blue-600 focus:text-white transition-all appearance-none cursor-pointer">
                <option className="bg-slate-950">Heavy Steel Mill Cranes (IS-4137)</option>
                <option className="bg-slate-950">Infrastructure / Gantry Systems</option>
                <option className="bg-slate-950">PEB & Industrial Sheds</option>
                <option className="bg-slate-950">Maintenance & Retrofitting</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Specifications</label>
              <textarea rows={3} className="w-full px-0 py-3 bg-transparent border-b border-slate-800 text-white focus:outline-none focus:border-blue-600 transition-all placeholder:text-slate-700 resize-none" placeholder="Detail your capacity and span requirements..." />
            </div>

            <button className="group relative w-full py-6 bg-white text-slate-950 font-black rounded-2xl hover:bg-blue-600 hover:text-white transition-all duration-500 overflow-hidden uppercase tracking-widest text-xs">
              <span className="relative z-10">Dispatch Request</span>
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
