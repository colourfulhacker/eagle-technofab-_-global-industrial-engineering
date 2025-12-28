
import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductGrid from './components/ProductGrid';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import SEO from './components/SEO';
import ClientTrust from './components/ClientTrust';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pageVariants = {
    initial: { opacity: 0, y: 10 },
    enter: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.4 } }
  };

  return (
    <HelmetProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
        <SEO />
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-blue-600 focus:text-white focus:p-4">
          Skip to main content
        </a>

        <Header scrolled={scrolled} />

        <main id="main-content" className="flex-grow" role="main">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={
                <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
                  <Hero />
                  <section className="py-12 bg-white" aria-labelledby="trust-heading">
                    <h2 id="trust-heading" className="sr-only">Our Trusted Clients</h2>
                    <ClientTrust />
                  </section>
                  <section className="py-32 bg-slate-950 text-white relative overflow-hidden">
                    <Features />
                  </section>
                </motion.div>
              } />
              <Route path="/products" element={
                <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit" className="pt-32 pb-32">
                  <ProductGrid />
                </motion.div>
              } />
              <Route path="/about" element={
                <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit" className="pt-32 pb-32 bg-white">
                  <About />
                </motion.div>
              } />
              <Route path="/contact" element={
                <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit" className="pt-32 pb-32">
                  <Contact />
                </motion.div>
              } />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </HelmetProvider>
  );
};

export default App;
