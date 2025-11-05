interface LogoProps {
  size?: number;
  className?: string;
}

export const Logo = ({ size = 40, className }: LogoProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer circle - representing global finance */}
      <circle cx="50" cy="50" r="45" stroke="#5B4CF5" strokeWidth="3" fill="none" />
      
      {/* Inner star pattern - Stellar network */}
      <path
        d="M50 15 L55 35 L75 35 L59 47 L65 67 L50 55 L35 67 L41 47 L25 35 L45 35 Z"
        fill="#5B4CF5"
      />
      
      {/* DeFi nodes - representing decentralization */}
      <circle cx="50" cy="50" r="8" fill="#FFB800" />
      <circle cx="30" cy="30" r="5" fill="#FFB800" opacity="0.8" />
      <circle cx="70" cy="30" r="5" fill="#FFB800" opacity="0.8" />
      <circle cx="30" cy="70" r="5" fill="#FFB800" opacity="0.8" />
      <circle cx="70" cy="70" r="5" fill="#FFB800" opacity="0.8" />
      
      {/* Connecting lines - network effect */}
      <line x1="50" y1="50" x2="30" y2="30" stroke="#5B4CF5" strokeWidth="1.5" opacity="0.4" />
      <line x1="50" y1="50" x2="70" y2="30" stroke="#5B4CF5" strokeWidth="1.5" opacity="0.4" />
      <line x1="50" y1="50" x2="30" y2="70" stroke="#5B4CF5" strokeWidth="1.5" opacity="0.4" />
      <line x1="50" y1="50" x2="70" y2="70" stroke="#5B4CF5" strokeWidth="1.5" opacity="0.4" />
    </svg>
  );
};

interface LogoWithTextProps {
  size?: "sm" | "md" | "lg";
}

export const LogoWithText = ({ size = "md" }: LogoWithTextProps) => {
  const dimensions = {
    sm: { logo: 32, font: "18px" },
    md: { logo: 40, font: "24px" },
    lg: { logo: 56, font: "32px" },
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <Logo size={dimensions[size].logo} />
      <span
        style={{
          fontSize: dimensions[size].font,
          fontWeight: 700,
          background: "linear-gradient(135deg, #5B4CF5 0%, #FFB800 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        DeFisy
      </span>
    </div>
  );
};

