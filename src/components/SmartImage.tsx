import { useState, useEffect } from "react";
import { ShoppingBag } from "lucide-react";

interface SmartImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}

export function SmartImage({
  src,
  fallbackSrc,
  alt,
  className = "",
  loading = "lazy",
}: SmartImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [usedFallback, setUsedFallback] = useState(false);
  const [failedCompletely, setFailedCompletely] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setUsedFallback(false);
    setFailedCompletely(false);
  }, [src]);

  const handleError = () => {
    if (!usedFallback && fallbackSrc && fallbackSrc !== currentSrc) {
      setUsedFallback(true);
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailedCompletely(true);
  };

  if (failedCompletely) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFECE5] text-[#57534E] ${className}`}
      >
        <ShoppingBag className="w-8 h-8 text-[#D4AF37] mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-center px-4 max-w-[200px] leading-snug">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
