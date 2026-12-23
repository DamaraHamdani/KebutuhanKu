import { ArrowRight } from "lucide-react";
import { APP_CONFIG, buildWhatsAppUrl } from "../../appConfig.js";
import { SmartImage } from "./SmartImage";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[680px] flex items-end md:items-center overflow-hidden bg-[#1A1615]"
    >
      {/* Full-bleed architectural retail background */}
      <SmartImage
        src={APP_CONFIG.heroImage}
        fallbackSrc={APP_CONFIG.fallbackImage}
        alt="Interior toko ritel modern KebutuhanKu dengan penataan produk rumah tangga dan kebutuhan harian"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Measured contrast scrim for crisp WCAG AA+ legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1A1615]/92 via-[#1A1615]/68 to-[#1A1615]/38 md:bg-gradient-to-r md:from-[#1A1615]/92 md:via-[#1A1615]/70 md:to-[#1A1615]/25"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-12 sm:py-24">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-5">
            <span aria-hidden="true" className="h-[1px] w-8 bg-[#D4AF37]" />
            <span className="text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#E6D49A]">
              Toko Ritel Kebutuhan Sehari-hari
            </span>
          </div>

          <h1
            className="text-[#FAF8F5] font-bold tracking-[-0.03em] leading-[1.12]"
            style={{ fontSize: "clamp(2.25rem, 4.6vw, 3.85rem)" }}
          >
            {APP_CONFIG.tagline}
          </h1>

          <p className="mt-5 text-[15px] sm:text-lg text-[#E7E2D8] leading-[1.65] max-w-xl font-normal">
            Temukan berbagai kebutuhan sehari-hari dengan pilihan produk berkualitas, harga
            kompetitif, dan pengalaman belanja yang lebih praktis bersama{" "}
            {APP_CONFIG.brandName}.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <a
              href="#produk"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#1A1615] bg-[#D4AF37] rounded-lg hover:bg-[#DFBD4D] transition-colors whitespace-nowrap shrink-0"
            >
              Jelajahi Produk
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={buildWhatsAppUrl("Halo KebutuhanKu, saya ingin menanyakan produk dan layanan Anda.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] bg-[#FAF8F5]/10 border border-[#FAF8F5]/35 rounded-lg hover:bg-[#FAF8F5]/20 transition-colors whitespace-nowrap shrink-0 backdrop-blur-xs"
            >
              Hubungi Kami
            </a>
          </div>

          <div className="mt-10 pt-6 border-t border-[#FAF8F5]/20 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] text-[#D6D0C6]">
            <span>Kebutuhan Rumah Tangga</span>
            <span aria-hidden="true" className="text-[#D4AF37]">·</span>
            <span>Makanan & Minuman</span>
            <span aria-hidden="true" className="text-[#D4AF37]">·</span>
            <span>Produk Kebersihan</span>
            <span aria-hidden="true" className="text-[#D4AF37]">·</span>
            <span>Perawatan Pribadi</span>
          </div>
        </div>
      </div>
    </section>
  );
}
