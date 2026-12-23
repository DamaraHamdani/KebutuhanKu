import { useEffect, useState } from "react";
import { X, ShoppingBag, Check, Sparkles, Plus, Minus } from "lucide-react";
import { formatRupiah } from "../../appConfig.js";
import { type ProductItem } from "../types/config";
import { SmartImage } from "./SmartImage";

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (product: ProductItem, quantity: number) => void;
  onAskConsultant: (prompt: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onAskConsultant,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const lineEstimate = product.price * quantity;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1615]/65 backdrop-blur-xs animate-panel-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] rounded-2xl shadow-2xl border border-[#E5DED2] grid grid-cols-1 md:grid-cols-2 animate-drawer-in"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFFFFF]/92 text-[#1A1615] hover:bg-[#FAF8F5] border border-[#E5DED2] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[4/3] md:aspect-auto md:h-full bg-[#F2EDE4] overflow-hidden">
          <SmartImage
            src={product.image}
            fallbackSrc={product.fallbackImage}
            alt={product.name}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] font-medium">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{product.sku}</span>
            </div>

            <h2
              id="product-detail-title"
              className="mt-2.5 text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#1A1615] leading-snug"
            >
              {product.name}
            </h2>

            <div className="mt-4 pb-5 border-b border-[#EFECE5]">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-2xl font-bold text-[#1A1615] tabular-nums">
                  {formatRupiah(product.price)}
                </span>
                <span className="text-sm text-[#57534E]">{product.unit}</span>
              </div>
              <p className="mt-1 text-xs text-[#78716C]">
                {product.priceNote}. Harga terbaru &amp; stok dikonfirmasi saat checkout via WhatsApp.
              </p>
            </div>

            <p className="mt-5 text-[15px] text-[#44403C] leading-relaxed">
              {product.description}
            </p>

            <ul className="mt-5 space-y-2.5">
              {product.highlights.map((item: string) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#292524]">
                  <Check className="w-4 h-4 text-[#B89122] shrink-0 mt-0.5" strokeWidth={2.2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex items-center justify-between gap-4 py-3 px-4 rounded-xl bg-[#FAF8F5] border border-[#E5DED2]">
              <div className="flex items-center border border-[#DDD5C7] rounded-lg bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  aria-label="Kurangi jumlah"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#1A1615] hover:bg-[#F2EDE4] transition-colors rounded-l-lg"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-bold text-[#1A1615] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.min(99, prev + 1))}
                  aria-label="Tambah jumlah"
                  className="w-9 h-9 inline-flex items-center justify-center text-[#1A1615] hover:bg-[#F2EDE4] transition-colors rounded-r-lg"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-right">
                <p className="text-[11px] text-[#78716C]">Estimasi</p>
                <p className="text-sm font-bold text-[#1A1615] tabular-nums">
                  {formatRupiah(lineEstimate)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, quantity);
                onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF8F5] bg-[#1A1615] rounded-lg hover:bg-[#2E2725] transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
              Tambah ke Keranjang
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onAskConsultant(
                  `Tolong jelaskan lebih detail tentang ${product.name} (${product.category}) dan apakah cocok untuk kebutuhan keluarga.`
                );
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#1A1615] bg-[#FAF8F5] border border-[#E5DED2] rounded-lg hover:bg-[#F2EDE4] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#B89122]" />
              Tanya Konsultan Produk
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
