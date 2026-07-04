import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = 'w-12 h-12', showText = false }) => {
  return (
    <svg
      viewBox="0 0 500 500"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      id="rac-logo-svg"
    >
      <defs>
        {/* Shimmer/Glitter Gold Gradient */}
        <linearGradient id="gold-glitter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#AA7C11" />
          <stop offset="15%" stopColor="#D4AF37" />
          <stop offset="30%" stopColor="#FFF2B2" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="55%" stopColor="#AA7C11" />
          <stop offset="70%" stopColor="#D4AF37" />
          <stop offset="85%" stopColor="#FFF2B2" />
          <stop offset="100%" stopColor="#AA7C11" />
        </linearGradient>

        {/* Soft Metallic Gold Gradient */}
        <linearGradient id="gold-metallic" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8A6623" />
          <stop offset="25%" stopColor="#C5A059" />
          <stop offset="50%" stopColor="#FDF6C7" />
          <stop offset="75%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#8A6623" />
        </linearGradient>

        {/* Deep Royal to Midnight Blue Gradient */}
        <radialGradient id="blue-interior" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#0B3C82" />
          <stop offset="45%" stopColor="#031E4D" />
          <stop offset="80%" stopColor="#001233" />
          <stop offset="100%" stopColor="#00091C" />
        </radialGradient>

        {/* Silver/White Metallic Gradient for Wings */}
        <linearGradient id="silver-metallic" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D8D8D8" />
          <stop offset="30%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#B5B5B5" />
          <stop offset="75%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#A0A0A0" />
        </linearGradient>

        {/* Drop Shadow Filter */}
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000" floodOpacity="0.5" />
        </filter>

        <filter id="soft-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Main Shield with Drop Shadow */}
      <g filter="url(#shadow)">
        {/* Outer Gold Shimmer Shield */}
        <path
          d="M 250,45 Q 335,15 420,55 C 430,225 390,345 250,465 C 110,345 70,225 80,55 Q 165,15 250,45 Z"
          fill="url(#gold-glitter)"
          stroke="url(#gold-metallic)"
          strokeWidth="3"
        />

        {/* Inner Dark Gold Bevel */}
        <path
          d="M 250,57 Q 328,29 406,66 C 415,219 378,328 250,439 C 122,328 85,219 94,66 Q 172,29 250,57 Z"
          fill="url(#gold-metallic)"
          opacity="0.9"
        />

        {/* Blue Inner Shield */}
        <path
          d="M 250,65 Q 322,38 395,73 C 403,213 368,314 250,419 C 132,314 97,213 105,73 Q 178,38 250,65 Z"
          fill="url(#blue-interior)"
        />

        {/* Top 4-pointed Sparkle Star */}
        <path
          d="M 250,90 Q 250,105 265,105 Q 250,105 250,120 Q 250,105 235,105 Q 250,105 250,90 Z"
          fill="#FFFFFF"
          filter="url(#soft-glow)"
        />

        {/* Symmetrical Wings Group */}
        <g id="wings" className="transition-all duration-300">
          {/* Right Wing */}
          <g id="right-wing">
            {/* Upper white/silver feathers */}
            <path
              d="M 250,220 C 310,210 395,185 415,145 C 413,172 385,210 340,232 C 300,252 270,255 250,255 Z"
              fill="url(#silver-metallic)"
              stroke="#A0A0A0"
              strokeWidth="1"
            />
            <path
              d="M 250,238 C 300,225 380,205 400,172 C 395,195 370,228 325,248 C 285,266 265,268 250,268 Z"
              fill="url(#silver-metallic)"
              stroke="#808080"
              strokeWidth="1"
              opacity="0.95"
            />
            
            {/* Middle silver feather */}
            <path
              d="M 250,255 C 295,242 360,225 382,198 C 375,218 350,245 310,263 C 275,278 260,278 250,278 Z"
              fill="url(#silver-metallic)"
              stroke="#707070"
              strokeWidth="0.8"
              opacity="0.85"
            />

            {/* Lower gold/yellow accent feathers */}
            <path
              d="M 250,272 C 285,260 340,245 362,222 C 355,238 330,260 295,276 C 265,290 255,288 250,288 Z"
              fill="url(#gold-metallic)"
              stroke="#8A6623"
              strokeWidth="0.8"
            />
            <path
              d="M 250,288 C 275,278 315,265 335,245 C 328,258 305,276 278,288 C 260,296 254,295 250,295 Z"
              fill="url(#gold-metallic)"
              stroke="#5C4314"
              strokeWidth="0.8"
              opacity="0.9"
            />
          </g>

          {/* Left Wing (Mirrored right-wing using scale(-1, 1) around center x=250) */}
          <use href="#right-wing" transform="translate(500, 0) scale(-1, 1)" />
        </g>

        {/* Central 'RAC' Typography */}
        <text
          x="250"
          y="235"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="900"
          fontSize="52"
          fill="#FFFFFF"
          textAnchor="middle"
          letterSpacing="2"
          filter="url(#soft-glow)"
          id="rac-logo-text-rac"
        >
          RAC
        </text>

        {/* Curved Banner Background (Gold Border) */}
        <path
          d="M 105,315 C 105,315 200,383 250,383 C 300,383 395,315 395,315"
          fill="none"
          stroke="url(#gold-metallic)"
          strokeWidth="48"
          strokeLinecap="round"
        />
        {/* Curved Banner Inner Fill (Deep Navy) */}
        <path
          d="M 106,316 C 106,316 200,383 250,383 C 300,383 394,316 394,316"
          fill="none"
          stroke="#031E4D"
          strokeWidth="40"
          strokeLinecap="round"
        />

        {/* Curve Path for 'NANGANALLUR' Text (shifted slightly down for centering) */}
        <path
          id="nanganallur-path"
          d="M 115,315 C 115,315 200,381 250,381 C 300,381 385,315 385,315"
          fill="none"
        />

        {/* 'NANGANALLUR' curved text */}
        <text
          fontSize="20"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="4"
          fill="#FFFFFF"
          stroke="#000511"
          strokeWidth="0.5"
          paintOrder="stroke"
          id="rac-logo-text-nanganallur"
        >
          <textPath href="#nanganallur-path" startOffset="50%" textAnchor="middle">
            NANGANALLUR
          </textPath>
        </text>

        {/* 'ELITE' bold white text at the bottom */}
        <text
          x="250"
          y="420"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="900"
          fontSize="36"
          letterSpacing="3"
          fill="#FFFFFF"
          textAnchor="middle"
          stroke="#000511"
          strokeWidth="1"
          paintOrder="stroke"
          id="rac-logo-text-elite"
        >
          ELITE
        </text>

        {/* Bottom 4-pointed Sparkle Star */}
        <path
          d="M 250,438 Q 250,446 258,446 Q 250,446 250,454 Q 250,446 242,446 Q 250,446 250,438 Z"
          fill="#FFFFFF"
          filter="url(#soft-glow)"
        />
      </g>
    </svg>
  );
};
