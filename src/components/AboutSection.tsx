import { APP_CONFIG } from "../../appConfig.js";
import { SmartImage } from "./SmartImage";

export function AboutSection() {
  return (
    <section id="tentang" className="py-20 sm:py-24 bg-[#FFFFFF] border-y border-[#E5DED2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
        {/* Left editorial narrative & 4 hairline pillars */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[#B89122]">
              Tentang {APP_CONFIG.brandName}
            </p>
            <h2 className="mt-2 text-3xl sm:text-[34px] font-bold tracking-[-0.025em] text-[#1A1615] leading-tight">
              Lebih Dekat dengan Kebutuhan Anda.
            </h2>
            <p className="mt-5 text-[15px] sm:text-base text-[#57534E] leading-[1.7] max-w-2xl">
              {APP_CONFIG.description}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 border-t border-[#E5DED2]">
            {APP_CONFIG.pillars.map((pillar, idx) => (
              <div
                key={pillar.index}
                className={`py-6 sm:pr-6 border-b border-[#E5DED2] ${
                  idx % 2 === 1 ? "sm:pl-6 sm:border-l sm:border-[#E5DED2]" : ""
                }`}
              >
                <span className="text-xs font-semibold text-[#B89122] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-[#1A1615] tracking-[-0.015em]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#57534E] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right balanced architectural image */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="relative flex-1 min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden bg-[#F2EDE4]">
            <SmartImage
              src={APP_CONFIG.fallbackImage}
              fallbackSrc={APP_CONFIG.heroImage}
              alt="Lorong toko ritel modern KebutuhanKu dengan rak kayu hangat dan penataan produk yang rapi"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-[#78716C]">
            Penataan ruang belanja yang rapi untuk kenyamanan keluarga dan pekerja sehari-hari.
          </p>
        </div>
      </div>
    </section>
  );
}
