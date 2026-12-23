import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { APP_CONFIG } from "../../appConfig.js";

export function TestimonialsAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {/* Sample Testimonials Section — explicitly marked as Contoh Testimoni */}
      <section className="py-20 sm:py-24 bg-[#FFFFFF] border-t border-[#E5DED2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5DED2]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.06em] text-[#B89122]">
                Pengalaman Pelanggan
              </p>
              <h2 className="mt-2 text-3xl sm:text-[32px] font-bold tracking-[-0.025em] text-[#1A1615] leading-tight">
                Format Ulasan Pelanggan
              </h2>
            </div>
            <p className="text-xs text-[#78716C] max-w-sm leading-relaxed">
              Konten di bawah adalah <span className="font-semibold text-[#57534E]">Contoh Testimoni</span> siap
              diganti dengan ulasan pelanggan asli pada file konfigurasi.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {APP_CONFIG.sampleTestimonials.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between p-6 sm:p-7 bg-[#FAF8F5] border border-[#E5DED2] rounded-2xl"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.04em] text-[#B89122]">
                    {item.label}
                  </span>
                  <blockquote className="mt-3 text-[15px] text-[#292524] leading-[1.65]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-[#E5DED2]">
                  <div className="text-sm font-semibold text-[#1A1615]">
                    {item.author}
                  </div>
                  <div className="text-xs text-[#78716C] mt-0.5">{item.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section id="faq" className="py-20 sm:py-24 bg-[#FAF8F5] border-t border-[#E5DED2]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto pb-10">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#B89122]">
              Pertanyaan Umum
            </p>
            <h2 className="mt-2 text-3xl sm:text-[34px] font-bold tracking-[-0.025em] text-[#1A1615] leading-tight">
              Informasi Seputar Layanan &amp; Pemesanan
            </h2>
          </div>

          <div className="border-t border-[#DDD5C7] divide-y divide-[#DDD5C7]">
            {APP_CONFIG.faq.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <div key={item.question} className="py-1">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md"
                  >
                    <span className="text-base sm:text-[17px] font-semibold text-[#1A1615] group-hover:text-[#B89122] transition-colors leading-snug">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#DDD5C7] text-[#1A1615] shrink-0 transition-colors group-hover:border-[#D4AF37]"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#B89122]" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    data-open={isOpen}
                    className="accordion-content"
                  >
                    <div className="accordion-inner">
                      <p className="pb-6 pr-8 text-[15px] text-[#57534E] leading-[1.7]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
