interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "text-[#FAF8F5]" : "text-[#1A1615]";
  const frameBg = isLight ? "#FAF8F5" : "#1A1615";
  const frameStroke = "#D4AF37";
  const monogramMain = isLight ? "#1A1615" : "#FAF8F5";

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="32" height="32" rx="7" fill={frameBg} />
        <rect
          x="3.5"
          y="3.5"
          width="29"
          height="29"
          rx="5.5"
          stroke={frameStroke}
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <path
          d="M12.5 10.5V25.5"
          stroke={monogramMain}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M23.5 10.5L15 18L23.5 25.5"
          stroke={frameStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`text-[18px] font-bold tracking-[-0.025em] leading-none ${textColor}`}>
        Kebutuhan<span className="text-[#B89122] font-semibold" style={isLight ? { color: "#D4AF37" } : undefined}>Ku</span>
      </span>
    </span>
  );
}
