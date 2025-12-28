
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020617] text-white pt-32 pb-12 relative overflow-hidden">
      {/* Footer Decoration */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-blue-900/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          <div className="space-y-10">
            <div className="flex flex-col">
              <div className="bg-white px-4 py-2 rounded-lg inline-block w-fit">
                <img src="/logo.png" alt="Eagle Technofab LLP" className="h-12 w-auto object-contain" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-blue-500 mt-2">
                Engineering Legacy Since 1974
              </span>
            </div>
            <p className="text-slate-500 font-light text-lg leading-relaxed">
              Defined by precision. Driven by reliability. The choice of international corporates for mission-critical heavy lifting.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="w-12 h-12 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all duration-500">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-white">Project Portfolios</h4>
            <ul className="space-y-6 text-slate-500 text-sm font-medium">
              <li><a href="#" className="hover:text-blue-500 transition-colors">Heavy EOT Crane Systems</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Strategic Gantry Portal</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Automated Conveyor Paths</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Industrial PEB Solutions</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Custom Material Lifts</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-white">Institutional Quality</h4>
            <ul className="space-y-6 text-slate-500 text-sm font-medium">
              <li><a href="#" className="hover:text-blue-500 transition-colors">IS-4137 Technical Audit</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">ISO 9001:2015 Protocol</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Seismic Safety Validation</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Global Export Standards</a></li>
              <li><a href="#" className="hover:text-blue-500 transition-colors">Annual AMC Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-10 text-white">Insight Portal</h4>
            <p className="text-slate-500 text-sm font-light mb-8">Receive periodic engineering whitepapers and project updates.</p>
            <div className="relative group">
              <input type="email" placeholder="Corporate email" className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-4 text-xs focus:outline-none focus:border-blue-600 transition-all placeholder:text-slate-700" />
              <button className="absolute right-2 top-2 bottom-2 px-6 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 transition-all">Enroll</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-slate-900 text-slate-600 text-[9px] font-bold uppercase tracking-[0.3em]">
          <p>© {new Date().getFullYear()} Eagle Technofab LLP. Gujarat, India.</p>
          <div className="flex space-x-10 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Compliance</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Charter</a>
            <a href="#" className="hover:text-white transition-colors">Legal Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
