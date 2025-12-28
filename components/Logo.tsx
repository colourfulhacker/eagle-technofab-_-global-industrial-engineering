import React from 'react';

interface LogoProps {
    className?: string;
    variant?: 'header' | 'footer';
    theme?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ className = '', variant = 'header', theme = 'light' }) => {
    const isHeader = variant === 'header';
    const subtitleColor = theme === 'dark' ? 'text-white' : 'text-[#1e3a8a]';

    return (
        <div className={`flex flex-col items-center justify-center select-none ${className}`}>
            {/* Main EAGLE Text - Stencil/Military Style */}
            <h1
                className="font-['Black_Ops_One'] text-[#C0392B] leading-none tracking-wider text-center"
                style={{
                    fontSize: isHeader ? '2.5rem' : '3rem',
                    textShadow: '2px 2px 0px rgba(0,0,0,0.1)'
                }}
            >
                EAGLE
            </h1>

            {/* Subtitle TECHNOFAB LLP */}
            <div
                className={`${subtitleColor} font-bold sans-serif uppercase tracking-[0.2em] text-center w-full flex justify-between`}
                style={{
                    fontSize: isHeader ? '0.65rem' : '0.8rem',
                    marginTop: '-0.2rem'
                }}
            >
                <span>TECHNOFAB</span>
                <span>LLP</span>
            </div>
        </div>
    );
};

export default Logo;
