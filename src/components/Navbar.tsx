import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { buildWhatsAppUrl } from "../../appConfig.js";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Produk", href: "#produk" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Galeri", href: "#galeri" },
  { label: "FAQ", href: "#faq" },
];

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5DED2]"
          : "bg-[#FAF8F5] border-b border-[#E5DED2]/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          aria-label="KebutuhanKu — Kembali ke beranda"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-sm font-medium text-[#57534E] hover:text-[#1A1615] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute left-0 bottom-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#D4AF37] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary Cart CTA + Mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka keranjang belanja, ${cartCount} barang`}
            className="inline-flex items-center justify-center gap-2 h-10 md:h-auto px-3 md:px-5 md:py-2.5 text-sm font-semibold text-[#FAF8F5] bg-[#1A1615] rounded-lg hover:bg-[#2E2725] transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="hidden md:inline">Keranjang</span>
            {cartCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#D4AF37] text-[#1A1615] text-xs font-bold tabular-nums leading-none">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1A1615] hover:bg-[#EFECE5] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile navigation panel */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="md:hidden bg-[#FFFFFF] border-t border-[#E5DED2] px-5 pt-3 pb-6 animate-panel-fade"
        >
          <div className="flex flex-col divide-y divide-[#F0EAE0]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3.5 text-[15px] font-medium text-[#292524] hover:text-[#1A1615] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href={buildWhatsAppUrl("Halo KebutuhanKu, saya ingin menghubungi tim Anda untuk informasi produk.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="mt-4 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#FAF8F5] bg-[#1A1615] rounded-lg hover:bg-[#2E2725] transition-colors"
          >
            Hubungi Kami
          </a>
        </nav>
      )}
    </header>
  );
}
