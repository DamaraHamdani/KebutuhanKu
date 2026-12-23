import { Mail, MapPin, MessageCircle } from "lucide-react";
import { APP_CONFIG, buildWhatsAppUrl } from "../../appConfig.js";
import { BrandLogo } from "./BrandLogo";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Produk", href: "#produk" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Galeri", href: "#galeri" },
  { label: "FAQ", href: "#faq" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1615] text-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F5]/12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="KebutuhanKu — Beranda">
              <BrandLogo variant="light" />
            </a>
            <p className="mt-4 text-sm font-medium text-[#D4AF37]">
              {APP_CONFIG.tagline}
            </p>
            <p className="mt-3 text-sm text-[#D6D0C6] leading-relaxed max-w-md">
              {APP_CONFIG.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-[#D4AF37] mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#D6D0C6] hover:text-[#FAF8F5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.06em] text-[#D4AF37] mb-4">
              Kontak Resmi
            </h3>
            <ul className="space-y-3 text-sm text-[#D6D0C6]">
              <li>
                <a
                  href={buildWhatsAppUrl("Halo KebutuhanKu, saya ingin menanyakan informasi produk.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-[#FAF8F5] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span className="tabular-nums">{APP_CONFIG.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${APP_CONFIG.contact.email}`}
                  className="inline-flex items-start gap-2.5 hover:text-[#FAF8F5] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{APP_CONFIG.contact.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{APP_CONFIG.contact.address}</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-[#A8A29E] leading-relaxed">
              {APP_CONFIG.contact.serviceNote}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A8A29E]">
          <p>
            &copy; {currentYear} {APP_CONFIG.brandName}. Seluruh hak cipta dilindungi.
          </p>
          <p>Harga produk bersifat indikatif dan dapat berubah sewaktu-waktu.</p>
        </div>
      </div>
    </footer>
  );
}
