import { useEffect, useMemo, useState } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import {
  APP_CONFIG,
  formatRupiah,
  buildWhatsAppUrl,
} from "../../appConfig.js";
import { type CartItem } from "../types/config";
import { SmartImage } from "./SmartImage";

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: number, delta: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerNote, setCustomerNote] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const whatsappCheckoutUrl = useMemo(() => {
    const lines: string[] = [
      `Halo ${APP_CONFIG.brandName}, saya ingin mengonfirmasi pesanan berikut:`,
      "",
    ];

    items.forEach((item, index) => {
      const lineTotal = item.product.price * item.quantity;
      lines.push(
        `${index + 1}. ${item.product.name} (${item.product.sku})`,
        `   Qty: ${item.quantity} x ${formatRupiah(item.product.price)} = ${formatRupiah(lineTotal)}`
      );
    });

    lines.push("", `Estimasi Subtotal (indikatif): ${formatRupiah(subtotal)}`);

    if (customerName.trim()) {
      lines.push("", `Nama: ${customerName.trim()}`);
    }
    if (customerAddress.trim()) {
      lines.push(`Alamat/Lokasi: ${customerAddress.trim()}`);
    }
    if (customerNote.trim()) {
      lines.push(`Catatan: ${customerNote.trim()}`);
    }

    lines.push(
      "",
      "Mohon konfirmasi ketersediaan stok, harga terbaru, dan ongkos kirim. Terima kasih."
    );

    return buildWhatsAppUrl(lines.join("\n"));
  }, [items, subtotal, customerName, customerAddress, customerNote]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1615]/55 backdrop-blur-xs animate-panel-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#FAF8F5] border-l border-[#E5DED2] shadow-2xl flex flex-col animate-drawer-in"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <header className="px-5 sm:px-6 py-4 bg-[#FFFFFF] border-b border-[#E5DED2] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2
              id="cart-drawer-title"
              className="text-base sm:text-lg font-bold text-[#1A1615] tracking-[-0.015em]"
            >
              Keranjang Belanja
            </h2>
            <p className="text-xs text-[#78716C] tabular-nums mt-0.5">
              {totalCount} barang dipilih
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang belanja"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#1A1615] hover:bg-[#F2EDE4] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-14 h-14 rounded-full bg-[#F2EDE4] flex items-center justify-center mb-4">
              <ShoppingBag className="w-6 h-6 text-[#B89122]" strokeWidth={1.6} />
            </div>
            <h3 className="text-base font-semibold text-[#1A1615]">
              Keranjang masih kosong
            </h3>
            <p className="mt-1.5 text-sm text-[#57534E] max-w-xs leading-relaxed">
              Pilih beberapa kebutuhan Anda terlebih dahulu, lalu konfirmasi pesanan sekaligus
              melalui WhatsApp.
            </p>
            <a
              href="#produk"
              onClick={onClose}
              className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] bg-[#1A1615] rounded-lg hover:bg-[#2E2725] transition-colors"
            >
              Jelajahi Produk
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-5">
              {/* Itemized List */}
              <ul className="divide-y divide-[#E5DED2]">
                {items.map((item) => {
                  const lineTotal = item.product.price * item.quantity;
                  return (
                    <li key={item.product.id} className="py-4 first:pt-1 flex gap-3.5">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#F2EDE4] shrink-0 border border-[#E5DED2]">
                        <SmartImage
                          src={item.product.image}
                          fallbackSrc={item.product.fallbackImage}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-[#1A1615] leading-snug line-clamp-2">
                              {item.product.name}
                            </h3>
                            <p className="text-xs text-[#78716C] mt-0.5 tabular-nums">
                              {formatRupiah(item.product.price)} {item.product.unit}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id)}
                            aria-label={`Hapus ${item.product.name} dari keranjang`}
                            className="p-1.5 text-[#78716C] hover:text-[#991B1B] transition-colors shrink-0 rounded-md hover:bg-[#FEF2F2]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center border border-[#DDD5C7] rounded-lg bg-[#FFFFFF]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.product.id, -1)}
                              aria-label={`Kurangi jumlah ${item.product.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#1A1615] hover:bg-[#F2EDE4] transition-colors rounded-l-lg"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span
                              className="w-9 text-center text-sm font-semibold text-[#1A1615] tabular-nums"
                              aria-label={`Jumlah ${item.product.name}: ${item.quantity}`}
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.product.id, 1)}
                              aria-label={`Tambah jumlah ${item.product.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#1A1615] hover:bg-[#F2EDE4] transition-colors rounded-r-lg"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#1A1615] tabular-nums">
                            {formatRupiah(lineTotal)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Optional customer info for faster WA confirmation */}
              <div className="pt-4 border-t border-[#E5DED2] space-y-3">
                <p className="text-xs font-semibold text-[#57534E]">
                  Detail Pengiriman (Opsional)
                </p>

                <input
                  type="text"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  maxLength={80}
                  placeholder="Nama penerima"
                  aria-label="Nama penerima"
                  className="w-full h-10 px-3 text-sm bg-[#FFFFFF] text-[#1A1615] placeholder:text-[#78716C] border border-[#DDD5C7] rounded-lg focus:border-[#D4AF37] focus:outline-none"
                />

                <input
                  type="text"
                  value={customerAddress}
                  onChange={(event) => setCustomerAddress(event.target.value)}
                  maxLength={200}
                  placeholder="Alamat atau area pengiriman"
                  aria-label="Alamat atau area pengiriman"
                  className="w-full h-10 px-3 text-sm bg-[#FFFFFF] text-[#1A1615] placeholder:text-[#78716C] border border-[#DDD5C7] rounded-lg focus:border-[#D4AF37] focus:outline-none"
                />

                <textarea
                  value={customerNote}
                  onChange={(event) => setCustomerNote(event.target.value)}
                  maxLength={250}
                  rows={2}
                  placeholder="Catatan tambahan (opsional)"
                  aria-label="Catatan tambahan"
                  className="w-full px-3 py-2 text-sm bg-[#FFFFFF] text-[#1A1615] placeholder:text-[#78716C] border border-[#DDD5C7] rounded-lg focus:border-[#D4AF37] focus:outline-none resize-none"
                />
              </div>
            </div>

            {/* Footer Checkout Summary */}
            <footer className="px-5 sm:px-6 py-4 bg-[#FFFFFF] border-t border-[#E5DED2] space-y-3 shrink-0">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-[#57534E]">
                  Estimasi Subtotal
                </span>
                <span className="text-xl font-bold text-[#1A1615] tabular-nums">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              <p className="text-[11px] text-[#78716C] leading-snug">
                Harga bersifat indikatif. Total akhir, stok, dan ongkos kirim dikonfirmasi langsung
                oleh admin KebutuhanKu di WhatsApp.
              </p>

              <a
                href={whatsappCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF8F5] bg-[#1A1615] rounded-lg hover:bg-[#2E2725] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
                Konfirmasi Pesanan via WhatsApp
              </a>

              <button
                type="button"
                onClick={onClearCart}
                className="w-full py-2 text-xs font-medium text-[#78716C] hover:text-[#991B1B] transition-colors"
              >
                Kosongkan Keranjang
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
