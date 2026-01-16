
import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  white?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 160, white = false }) => {
  const colorPrimary = white ? "#FFFFFF" : "#020617";
  const colorAccent = "#e11d48";

  const width = size;
  const height = size * 0.38;

  return (
    <div className={`relative inline-flex flex-col items-start ${className}`} style={{ width }}>
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 200 65" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <defs>
          <linearGradient id="geslaGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={colorPrimary} />
            <stop offset="50%" stopColor={colorAccent} />
            <stop offset="100%" stopColor={colorPrimary} />
          </linearGradient>

          <style>
            {`
              @keyframes drawGesla {
                0% { stroke-dashoffset: 500; fill: transparent; }
                60% { stroke-dashoffset: 0; fill: transparent; }
                100% { stroke-dashoffset: 0; fill: ${colorPrimary}; }
              }
              .gesla-text-main {
                font-family: 'Plus Jakarta Sans', sans-serif;
                font-weight: 900;
                font-size: 58px;
                letter-spacing: -0.06em;
                stroke: ${colorPrimary};
                stroke-width: 0.5px;
                stroke-dasharray: 500;
                animation: drawGesla 3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
              }
              .gesla-bar {
                transform-origin: left;
                animation: scaleX 1.5s cubic-bezier(0.16, 1, 0.3, 1) 2s forwards;
                opacity: 0;
              }
              @keyframes scaleX {
                from { transform: scaleX(0); opacity: 0; }
                to { transform: scaleX(1); opacity: 1; }
              }
            `}
          </style>
        </defs>

        <text 
          x="0" 
          y="52" 
          className="gesla-text-main"
          style={{ fill: colorPrimary }}
        >
          GESLA
        </text>

        <rect 
          x="4" 
          y="58" 
          width="60"
          height="4" 
          rx="2" 
          fill={colorAccent} 
          className="gesla-bar shadow-glow-red"
        />
      </svg>
      
      {!white && (
        <span className="text-[8px] font-black uppercase tracking-[0.5em] text-slate-400 mt-3 ml-1 animate-[fadeIn_1s_ease-out_2.5s_forwards] opacity-0">
          SYSTEM INTELLIGENCE
        </span>
      )}
    </div>
  );
};

export default Logo;
