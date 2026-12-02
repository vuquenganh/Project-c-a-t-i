import React from 'react';
import { SvgSceneKey } from '../data/hueData';

interface HueArtworkFallbackProps {
  scene: SvgSceneKey;
  title: string;
  className?: string;
}

export const HueArtworkFallback: React.FC<HueArtworkFallbackProps> = ({
  scene,
  title,
  className = 'w-full h-full',
}) => {
  switch (scene) {
    case 'hills':
      return (
        <svg
          viewBox="0 0 800 600"
          className={className}
          role="img"
          aria-label={title}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="hillsSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="55%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#E9D5FF" />
            </linearGradient>
            <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#hillsSky)" />
          <circle cx="580" cy="145" r="56" fill="#FEF3C7" opacity="0.92" />
          <path
            d="M0 320 Q180 220 380 290 T800 265 L800 600 L0 600 Z"
            fill="#6D28D9"
            opacity="0.28"
          />
          <path
            d="M0 365 Q230 270 460 345 T800 325 L800 600 L0 600 Z"
            fill="#15803D"
            opacity="0.82"
          />
          <path
            d="M210 600 C250 480 410 430 485 385 C530 358 615 350 700 340 L760 355 C640 382 560 405 510 455 C455 510 430 560 415 600 Z"
            fill="url(#riverGrad)"
          />
          <path
            d="M0 435 Q180 375 340 450 T660 490 L800 470 L800 600 L0 600 Z"
            fill="#166534"
          />
          {/* Pine trees silhouettes */}
          {[75, 130, 195, 655, 725].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${idx % 2 === 0 ? 415 : 435})`}>
              <rect x="-4" y="38" width="8" height="32" fill="#451A03" />
              <polygon points="0,-36 -26,18 26,18" fill="#064E3B" />
              <polygon points="0,-14 -32,42 32,42" fill="#065F46" />
            </g>
          ))}
        </svg>
      );

    case 'bay':
      return (
        <svg
          viewBox="0 0 800 600"
          className={className}
          role="img"
          aria-label={title}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="baySky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="65%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
            <linearGradient id="bayWater" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#baySky)" />
          <path
            d="M0 290 Q170 155 340 235 T680 215 L800 245 L800 350 L0 350 Z"
            fill="#1E3A8A"
            opacity="0.35"
          />
          <path
            d="M0 310 Q140 210 290 275 T590 265 L800 300 L800 355 L0 355 Z"
            fill="#0F766E"
            opacity="0.72"
          />
          <rect x="0" y="340" width="800" height="260" fill="url(#bayWater)" />
          {/* Crescent golden beach */}
          <path
            d="M0 440 Q260 390 480 485 T800 520 L800 600 L0 600 Z"
            fill="#FDE68A"
          />
          <path
            d="M0 448 Q260 400 480 495 T800 530"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
            opacity="0.75"
          />
          {/* White clouds */}
          <ellipse cx="180" cy="115" rx="75" ry="22" fill="#FFFFFF" opacity="0.8" />
          <ellipse cx="610" cy="95" rx="95" ry="26" fill="#FFFFFF" opacity="0.75" />
        </svg>
      );

    case 'com-hen':
      return (
        <svg
          viewBox="0 0 800 600"
          className={className}
          role="img"
          aria-label={title}
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="800" height="600" fill="#F1EBE1" />
          <circle cx="400" cy="300" r="245" fill="#E5DDD0" />
          {/* Wooden tray */}
          <circle cx="400" cy="300" r="210" fill="#78350F" />
          <circle cx="400" cy="300" r="196" fill="#92400E" />
          {/* Main ceramic bowl */}
          <circle cx="355" cy="305" r="138" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="6" />
          <circle cx="355" cy="305" r="118" fill="#FAF7F2" />
          {/* Herbs & toppings */}
          <path d="M250 280 Q310 215 415 245 Q460 315 385 390 Q285 400 250 280 Z" fill="#16A34A" opacity="0.85" />
          <circle cx="345" cy="295" r="58" fill="#FDE68A" />
          {/* Clams */}
          {[
            [325, 280],
            [355, 270],
            [375, 300],
            [340, 320],
            [315, 305],
          ].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="12" ry="8" fill="#B45309" />
          ))}
          {/* Peanuts & chili */}
          <circle cx="395" cy="335" r="12" fill="#DC2626" />
          <circle cx="378" cy="350" r="6" fill="#D97706" />
          <circle cx="310" cy="340" r="6" fill="#D97706" />
          {/* Small broth cup */}
          <circle cx="545" cy="255" r="56" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="4" />
          <circle cx="545" cy="255" r="44" fill="#F59E0B" opacity="0.55" />
          {/* Chopsticks */}
          <rect x="480" y="340" width="160" height="9" rx="4" transform="rotate(-18 480 340)" fill="#451A03" />
          <rect x="490" y="362" width="160" height="9" rx="4" transform="rotate(-14 490 362)" fill="#451A03" />
        </svg>
      );

    case 'nem-lui':
      return (
        <svg
          viewBox="0 0 800 600"
          className={className}
          role="img"
          aria-label={title}
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="800" height="600" fill="#F5EFE6" />
          <ellipse cx="400" cy="325" rx="285" ry="205" fill="#D6C7B2" />
          <ellipse cx="400" cy="315" rx="265" ry="188" fill="#FAF7F2" stroke="#B45309" strokeWidth="4" />
          {/* Lemongrass skewers */}
          {[-75, -25, 25, 75].map((dy, idx) => (
            <g key={idx} transform={`translate(215, ${305 + dy}) rotate(-10)`}>
              <rect x="0" y="-5" width="270" height="10" rx="5" fill="#A3E635" />
              <rect x="35" y="-18" width="155" height="36" rx="18" fill="#B45309" />
              <rect x="48" y="-12" width="128" height="10" rx="5" fill="#D97706" opacity="0.7" />
            </g>
          ))}
          {/* Peanut dipping bowl */}
          <circle cx="555" cy="250" r="68" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="4" />
          <circle cx="555" cy="250" r="54" fill="#92400E" />
          <circle cx="545" cy="242" r="8" fill="#FDE68A" />
          <circle cx="568" cy="258" r="6" fill="#DC2626" />
          {/* Fresh herbs */}
          <ellipse cx="540" cy="395" rx="75" ry="42" fill="#15803D" />
          <ellipse cx="565" cy="382" rx="50" ry="28" fill="#22C55E" opacity="0.85" />
        </svg>
      );

    case 'che-hue':
      return (
        <svg
          viewBox="0 0 800 600"
          className={className}
          role="img"
          aria-label={title}
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="800" height="600" fill="#F3E8FF" />
          <ellipse cx="400" cy="360" rx="300" ry="150" fill="#5B21B6" opacity="0.14" />
          <ellipse cx="400" cy="350" rx="265" ry="125" fill="#B45309" />
          <ellipse cx="400" cy="342" rx="250" ry="114" fill="#D97706" />
          {/* Three colorful Hue sweet soup glasses */}
          {[
            { x: 255, y: 295, color: '#F59E0B', top: '#FEF3C7' },
            { x: 400, y: 260, color: '#7C3AED', top: '#EDE9FE' },
            { x: 545, y: 295, color: '#10B981', top: '#D1FAE5' },
          ].map((cup, i) => (
            <g key={i} transform={`translate(${cup.x}, ${cup.y})`}>
              <path d="M-54 -40 L54 -40 L42 65 Q0 82 -42 65 Z" fill="#FFFFFF" opacity="0.92" />
              <path d="M-46 -12 L46 -12 L36 58 Q0 72 -36 58 Z" fill={cup.color} opacity="0.88" />
              <ellipse cx="0" cy="-12" rx="46" ry="14" fill={cup.top} />
              <ellipse cx="0" cy="-40" rx="54" ry="16" fill="none" stroke="#FFFFFF" strokeWidth="4" />
              <circle cx="-12" cy="-14" r="7" fill="#FDE68A" />
              <circle cx="14" cy="-10" r="6" fill="#FDE68A" />
            </g>
          ))}
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 800 600"
          className={className}
          role="img"
          aria-label={title}
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="800" height="600" fill="#F1EBE1" />
          <path d="M160 440 L640 440 L610 380 L190 380 Z" fill="#5B21B6" opacity="0.2" />
          <path d="M220 380 L580 380 L540 270 L260 270 Z" fill="#B45309" opacity="0.35" />
          <circle cx="400" cy="210" r="52" fill="#5B21B6" opacity="0.25" />
        </svg>
      );
  }
};
