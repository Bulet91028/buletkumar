import React from 'react';

interface SymbolProps {
  color: string;
  className?: string;
  size?: number;
}

export const GaneshaSymbol: React.FC<SymbolProps> = ({ color, className = '', size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Crown (Mukut) */}
      <path d="M40 10 L60 10 L50 2 M43 10 L43 20 M57 10 L57 20 M40 20 L60 20 M50 10 L50 20" />
      
      {/* Ears */}
      <path d="M40 25 C25 20 15 35 30 45 C35 48 38 45 40 42" />
      <path d="M60 25 C75 20 85 35 70 45 C65 48 62 45 60 42" />
      
      {/* Head */}
      <path d="M40 20 Q50 15 60 20 Q62 28 50 32 Q38 28 40 20 Z" />
      
      {/* Face Tilak */}
      <path d="M47 22 Q50 18 53 22" fill={color} />
      <path d="M49 18 L51 18" strokeWidth="2" />
      <path d="M50 24 L50 28" strokeWidth="2" />
      
      {/* Eyes */}
      <path d="M43 28 Q45 27 47 28" />
      <path d="M57 28 Q55 27 53 28" />
      
      {/* Trunk (Sond) */}
      <path d="M50 32 C50 45 40 55 42 62 C44 65 48 65 52 62 C55 58 57 54 59 54" strokeWidth="5" />
      
      {/* Modak on trunk */}
      <circle cx="61" cy="54" r="2" fill={color} />
      
      {/* Tusks */}
      <path d="M41 32 L37 34" strokeWidth="3" />
      <path d="M59 32 L62 33" strokeWidth="1.5" /> {/* Broken tusk */}
    </svg>
  );
};

export const SwastikSymbol: React.FC<SymbolProps> = ({ color, className = '', size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="6" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Swastika Arms */}
      <path d="M50 15 L50 85" />
      <path d="M15 50 L85 50" />
      <path d="M50 15 L85 15" />
      <path d="M50 85 L15 85" />
      <path d="M15 50 L15 15" />
      <path d="M85 50 L85 85" />
      
      {/* Four dots */}
      <circle cx="32" cy="32" r="3" fill={color} stroke="none" />
      <circle cx="68" cy="32" r="3" fill={color} stroke="none" />
      <circle cx="32" cy="68" r="3" fill={color} stroke="none" />
      <circle cx="68" cy="68" r="3" fill={color} stroke="none" />
    </svg>
  );
};

export const OmSymbol: React.FC<SymbolProps> = ({ color, className = '', size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Left upper curve */}
      <path d="M30 35 C35 25, 55 25, 55 40 C55 50, 40 55, 30 55" />
      {/* Left lower curve */}
      <path d="M30 55 C45 55, 60 65, 50 80 C40 92, 20 85, 25 75" />
      {/* Tail on right */}
      <path d="M50 55 C70 55, 80 65, 80 75 C80 82, 75 85, 70 85" />
      {/* Upper wave tail */}
      <path d="M51 40 C65 40, 75 35, 82 20" />
      
      {/* Crescent and Dot */}
      <path d="M60 22 C68 28, 78 26, 82 22" strokeWidth="3" />
      <circle cx="71" cy="14" r="3" fill={color} stroke="none" />
    </svg>
  );
};

export const KhandaSymbol: React.FC<SymbolProps> = ({ color, className = '', size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Central Double-Edged Sword (Khanda) */}
      <path d="M50 15 L50 85 M46 80 L54 80 M50 35 L40 40 L50 20 L60 40 Z" fill={color + '22'} />
      {/* Sharp blade center */}
      <path d="M50 15 L50 65" strokeWidth="6" />
      <path d="M42 65 L58 65" strokeWidth="4" />
      
      {/* Circular quoit (Chakkar) */}
      <circle cx="50" cy="50" r="18" strokeWidth="5" />
      
      {/* Two curved single-edged swords (Kirpans) */}
      <path d="M25 80 C20 50 40 30 45 28 C41 38 28 55 35 80 Z" fill={color + '22'} />
      <path d="M75 80 C80 50 60 30 55 28 C59 38 72 55 65 80 Z" fill={color + '22'} />
    </svg>
  );
};

export const EkOnkarSymbol: React.FC<SymbolProps> = ({ color, className = '', size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="5" 
      strokeLinecap="round" 
      className={className}
    >
      {/* Digit One (Ik) */}
      <path d="M25 45 C25 25, 45 25, 45 45 C45 65, 25 65, 25 45 Z" />
      <path d="M45 45 L55 45" />
      
      {/* Onkar symbol (Letter Oorha + open top curve) */}
      <path d="M55 45 C65 45, 75 35, 75 25 C75 12, 50 15, 55 30" />
      {/* Arch extending up and right */}
      <path d="M68 25 C68 15, 80 15, 85 20 C90 25, 88 35, 85 50" />
    </svg>
  );
};

export const KalashSymbol: React.FC<SymbolProps> = ({ color, className = '', size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Base stand */}
      <path d="M35 85 L65 85 L60 90 L40 90 Z" fill={color + '22'} />
      
      {/* Pot (Kalash body) */}
      <path d="M40 50 C25 55 25 80 40 85 L60 85 C75 80 75 55 60 50 Z" fill={color + '22'} />
      
      {/* Neck & Rim */}
      <path d="M40 50 L35 44 L65 44 L60 50 Z" />
      <ellipse cx="50" cy="44" rx="15" ry="3" />
      
      {/* Coconut on top */}
      <path d="M38 43 C38 30 50 12 50 12 C50 12 62 30 62 43 Z" fill={color + '44'} />
      
      {/* Mango leaves sticking out */}
      <path d="M32 44 C20 38 25 25 36 38 Z" fill={color} />
      <path d="M68 44 C80 38 75 25 64 38 Z" fill={color} />
      
      {/* Thread (Kalawa) on the neck */}
      <path d="M38 47 Q50 50 62 47" strokeWidth="2" />
      <path d="M38 49 Q50 52 62 49" strokeWidth="2" />
      
      {/* Swastika on pot */}
      <path d="M46 62 L54 62 M50 58 L50 70" strokeWidth="2" />
    </svg>
  );
};

export const BismillahSymbol: React.FC<SymbolProps> = ({ color, className = '', size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Star and Crescent */}
      <path d="M70 30 C50 30 40 45 40 60 C40 75 50 85 70 85 C52 85 45 73 45 60 C45 47 52 30 70 30 Z" fill={color} />
      
      {/* The Star */}
      <path d="M72 45 L75 50 L80 51 L76 55 L77 60 L72 57 L67 60 L68 55 L64 51 L69 50 Z" fill={color} stroke="none" />
      
      {/* Calligraphy-like visual path */}
      <path d="M15 50 C25 40 35 42 38 52 C41 62 30 70 25 65 C20 60 22 52 28 50" strokeWidth="3" />
      <path d="M22 35 C23 38 23 45 25 48" strokeWidth="2" />
      <circle cx="28" cy="30" r="2" fill={color} />
    </svg>
  );
};

export const ChristianCrossSymbol: React.FC<SymbolProps> = ({ color, className = '', size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="6" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Vertical post */}
      <path d="M50 15 L50 85" />
      {/* Horizontal beam */}
      <path d="M25 38 L75 38" />
      {/* Subtle details on cross tips */}
      <path d="M47 15 L53 15" strokeWidth="3" />
      <path d="M45 85 L55 85" strokeWidth="3" />
      <path d="M25 35 L25 41" strokeWidth="3" />
      <path d="M75 35 L75 41" strokeWidth="3" />
    </svg>
  );
};

export const HeartSymbol: React.FC<SymbolProps> = ({ color, className = '', size = 48 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      stroke={color} 
      strokeWidth="4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {/* Interlocking double hearts */}
      <path d="M38 32 C30 20 15 25 20 40 C25 55 38 65 45 70 C52 65 65 55 70 40 C75 25 60 20 52 32 Z" fill={color + '15'} />
      <path d="M55 42 C49 32 37 36 41 48 C45 60 55 68 60 72 C65 68 75 60 79 48 C83 36 71 32 65 42 Z" fill={color + '33'} />
    </svg>
  );
};

export const RenderSymbol: React.FC<{ symbol: string; color: string; size?: number; className?: string }> = ({
  symbol,
  color,
  size = 48,
  className = ''
}) => {
  switch (symbol) {
    case 'ganesha':
      return <GaneshaSymbol color={color} size={size} className={className} />;
    case 'swastik':
      return <SwastikSymbol color={color} size={size} className={className} />;
    case 'om':
      return <OmSymbol color={color} size={size} className={className} />;
    case 'khanda':
      return <KhandaSymbol color={color} size={size} className={className} />;
    case 'ek_onkar':
      return <EkOnkarSymbol color={color} size={size} className={className} />;
    case 'kalash':
      return <KalashSymbol color={color} size={size} className={className} />;
    case 'bismillah':
      return <BismillahSymbol color={color} size={size} className={className} />;
    case 'cross':
      return <ChristianCrossSymbol color={color} size={size} className={className} />;
    case 'none':
    default:
      return <HeartSymbol color={color} size={size} className={className} />;
  }
};
