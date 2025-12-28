import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppButton: React.FC = () => {
    const [isHovered, setIsHovered] = useState(false);
    const phoneNumber = "919825027580"; // Based on provided contact info
    const message = "Hello, I am interested in your engineering solutions and would like to know more.";

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <div className="fixed bottom-8 right-8 z-50 flex items-center justify-end">
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, x: 20, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.8 }}
                        className="mr-4 bg-white px-4 py-2 rounded-xl shadow-lg border border-slate-100 hidden md:block"
                    >
                        <p className="text-sm font-bold text-slate-800">Chat with us on WhatsApp</p>
                    </motion.div>
                )}
            </AnimatePresence>

            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group bg-[#25D366] p-4 rounded-full shadow-[0_8px_30px_rgb(37,211,102,0.4)] hover:shadow-[0_8px_30px_rgb(37,211,102,0.6)] transition-all duration-300 transform hover:scale-110 flex items-center justify-center overflow-hidden"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                aria-label="Chat on WhatsApp"
            >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>

                {/* Simple ripple effect */}
                <span className="absolute w-full h-full rounded-full bg-white opacity-20 animate-ping"></span>

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="relative z-10"
                >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-8.68-2.031-.967-.272-.297-.471-.446-.72-.446-.247 0-.52.004-.793.004-.27 0-.715.099-1.088.52-.371.421-1.435 1.408-1.432 3.434.002 2.025 1.468 3.981 1.666 4.254.198.272 2.872 4.417 6.991 6.162 2.72 1.152 3.27.917 3.863.843.595-.074 1.916-.793 2.189-1.562.273-.769.273-1.432.198-1.562z" />
                </svg>
            </a>
        </div>
    );
};

export default WhatsAppButton;
