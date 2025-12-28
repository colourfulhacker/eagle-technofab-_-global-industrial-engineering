
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import heroCrane from '../assets/hero_crane.png';
import weighBridge from '../assets/weigh_bridge.png';
import pebStructure from '../assets/peb_structure.png';
import productCollage from '../assets/product_collage.png';
import teamImg from '../assets/team_meeting.png';

const products = [
  {
    id: 'c1',
    title: "E.O.T. Cranes",
    capacity: "Up to 400 Tons",
    description: "Double Girder, Single Girder, and specialized cranes for steel and heavy engineering.",
    image: heroCrane,
    category: "Lifting"
  },
  {
    id: 'c2',
    title: "Electronic Weighbridges",
    capacity: "10T to 200T",
    description: "High-precision pit and pitless weighbridges designed for durability.",
    image: weighBridge,
    category: "Weighing"
  },
  {
    id: 'c3',
    title: "Pre-Engineered Buildings",
    capacity: "Custom Design",
    description: "Turnkey industrial sheds and heavy structural engineering solutions.",
    image: pebStructure,
    category: "Engineering"
  },
  {
    id: 'c4',
    title: "Electric Wire Rope Hoists",
    capacity: "Up to 30 Tons",
    description: "Modular, flame-proof, and heavy-duty hoists for safe lifting.",
    image: heroCrane,
    category: "Lifting"
  },
  {
    id: 'c5',
    title: "Material Handling Automation",
    capacity: "Automated Systems",
    description: "Conveyors and automated handling systems for process efficiency.",
    image: productCollage,
    category: "Automation"
  },
  {
    id: 'c6',
    title: "Heavy Fabrication",
    capacity: "IS Standards",
    description: "Custom fabrication for infrastructure and defense projects.",
    image: teamImg,
    category: "Engineering"
  }
];

const ProductGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Lifting', 'Weighing', 'Automation', 'Precision', 'Engineering'];

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="h-px w-12 bg-blue-600" />
            <span className="text-blue-600 font-bold uppercase tracking-[0.2em] text-xs">Our Capabilities</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-950 tracking-tight">Product Range.</h2>
        </div>

        <div className="flex flex-wrap gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${activeCategory === cat
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-white text-slate-500 hover:text-blue-600 hover:bg-slate-50 border border-slate-200'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        layout
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode='popLayout'>
          {filteredProducts.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-blue-200 shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 flex flex-col"
            >
              <div className="h-64 overflow-hidden relative bg-slate-100">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold text-slate-900 uppercase tracking-widest border border-white/50">
                  {p.category}
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-blue-600 font-bold text-[10px] uppercase tracking-widest block mb-2">{p.capacity}</span>
                  <h3 className="text-2xl font-bold text-slate-950 mb-3 leading-tight">{p.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{p.description}</p>
                </div>

                <a
                  href={`https://wa.me/919825027580?text=${encodeURIComponent(`I am interested in ${p.title} (${p.capacity})`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full py-3 bg-slate-50 hover:bg-blue-600 text-slate-900 hover:text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-colors duration-300 group-hover:shadow-[0_8px_20px_-8px_rgba(37,99,235,0.5)]"
                >
                  Enquire Now
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default ProductGrid;
