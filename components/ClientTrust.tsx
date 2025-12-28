
import React from 'react';
import { motion } from 'framer-motion';

const ClientTrust: React.FC = () => {
  // Directly sourced from the provided document's "Few Valuable Customers" section
  const clients = [
    "TATA STEEL", "ADANI", "RELIANCE", "L&T", "NTPC", 
    "ULTRATECH", "BHEL", "ACC", "JSW", "MAHINDRA", 
    "ASHOK LEYLAND", "GODREJ", "GVK", "SCHNEIDER"
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col space-y-10">
        <div className="flex items-center space-x-4">
          <div className="h-px w-12 bg-slate-300" />
          <span className="text-[10px] uppercase tracking-[0.4em] font-black text-slate-400">Trusted by India's Industrial Giants</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 lg:gap-12 items-center opacity-30 grayscale hover:grayscale-0 transition-all duration-1000">
          {clients.map((client, i) => (
            <motion.div 
              key={client}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05, opacity: 1 }}
              className="text-center font-black tracking-tighter text-slate-900 text-lg cursor-default whitespace-nowrap"
            >
              {client}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientTrust;
