import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { APP_CONFIG } from "../../appConfig.js";
import { SmartImage } from "./SmartImage";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = APP_CONFIG.gallery;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, items.length]);

  const currentItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section id="galeri" className="py-20 sm:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl pb-8 border-b border-[#E5DED2]">
          <p className="text-xs font-semibold tracking-[0.06em] text-[#B89122]">
            Galeri Toko
          </p>
          <h2 className="mt-2 text-3xl sm:text-[34px] font-bold tracking-[-0.025em] text-[#1A1615] leading-tight">
            Suasana Belanja &amp; Kurasi Produk
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[#57534E] leading-relaxed">
            Gambaran lingkungan ritel yang bersih, tertata, dan dirancang agar kebutuhan
            harian mudah ditemukan. Klik gambar untuk melihat tampilan lebih besar.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
          {items.map((item, idx) => {
            const spanClass =
              idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl bg-[#1A1615] text-left aspect-[4/3] lg:aspect-[16/10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${spanClass}`}
                aria-label={`Perbesar foto: ${item.title}`}
              >
                <SmartImage
                  src={item.image}
                  fallbackSrc={item.fallbackImage}
                  alt={`${item.title} — ${item.subtitle}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1A1615]/82 via-[#1A1615]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#FAF8F5] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13px] text-[#E5DFD5]">
                      {item.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#FAF8F5]/15 text-[#FAF8F5] border border-[#FAF8F5]/25 shrink-0 transition-transform duration-200 group-hover:scale-105"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {currentItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1615]/90 backdrop-blur-xs animate-panel-fade"
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri: ${currentItem.title}`}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Tutup tampilan galeri"
            className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FAF8F5]/12 text-[#FAF8F5] hover:bg-[#FAF8F5]/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex - 1 + items.length) % items.length);
            }}
            aria-label="Foto sebelumnya"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FAF8F5]/12 text-[#FAF8F5] hover:bg-[#FAF8F5]/25 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + 1) % items.length);
            }}
            aria-label="Foto berikutnya"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FAF8F5]/12 text-[#FAF8F5] hover:bg-[#FAF8F5]/25 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            className="w-full max-w-4xl animate-drawer-in"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#292524]">
              <SmartImage
                src={currentItem.image}
                fallbackSrc={currentItem.fallbackImage}
                alt={currentItem.title}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#FAF8F5]">
              <div>
                <h3 className="text-lg font-semibold">{currentItem.title}</h3>
                <p className="text-sm text-[#D6D0C6]">{currentItem.subtitle}</p>
              </div>
              <span className="text-xs text-[#D4AF37] tabular-nums">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
