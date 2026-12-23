import { useMemo, useState } from "react";
import { Search, ShoppingBag, ArrowUpRight, X, Check } from "lucide-react";
import {
  APP_CONFIG,
  formatRupiah,
} from "../../appConfig.js";
import { type ProductItem } from "../types/config";
import { SmartImage } from "./SmartImage";

interface ProductSectionProps {
  onSelectProduct: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem, quantity?: number) => void;
  cartQuantities: Record<number, number>;
}

export function ProductSection({
  onSelectProduct,
  onAddToCart,
  cartQuantities,
}: ProductSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [recentlyAddedId, setRecentlyAddedId] = useState<number | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return APP_CONFIG.products.filter((product) => {
      const matchesCategory =
        selectedCategory === "Semua" || product.category === selectedCategory;
      const matchesSearch =
        query.length === 0 ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory("Semua");
    setSearchQuery("");
  };

  const handleAdd = (product: ProductItem) => {
    onAddToCart(product, 1);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  return (
    <section id="produk" className="py-20 sm:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DED2]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.06em] text-[#B89122]">
              Koleksi Pilihan
            </p>
            <h2 className="mt-2 text-3xl sm:text-[34px] font-bold tracking-[-0.025em] text-[#1A1615] leading-tight">
              Kebutuhan Harian dalam Empat Kategori Utama
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-[#57534E] leading-relaxed">
              Tambahkan beberapa produk ke keranjang belanja terlebih dahulu, lalu konfirmasi
              seluruh pesanan sekaligus melalui WhatsApp. Seluruh harga bersifat indikatif.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari produk atau kategori..."
              aria-label="Cari produk atau kategori"
              className="w-full h-11 pl-10 pr-10 text-sm bg-[#FFFFFF] text-[#1A1615] placeholder:text-[#78716C] border border-[#DDD5C7] rounded-lg focus:border-[#D4AF37] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#1A1615] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive segmented category filter bar + count */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
            role="tablist"
            aria-label="Filter kategori produk"
          >
            {APP_CONFIG.categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? "bg-[#1A1615] text-[#FAF8F5]"
                      : "bg-transparent text-[#57534E] hover:bg-[#EFECE5] hover:text-[#1A1615]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#78716C] tabular-nums shrink-0">
            Menampilkan {filteredProducts.length} produk
          </p>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 py-16 px-6 text-center bg-[#FFFFFF] border border-[#E5DED2] rounded-2xl">
            <p className="text-base font-semibold text-[#1A1615]">
              Produk tidak ditemukan
            </p>
            <p className="mt-1.5 text-sm text-[#57534E]">
              Coba gunakan kata kunci lain atau tampilkan kembali seluruh kategori.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] bg-[#1A1615] rounded-lg hover:bg-[#2E2725] transition-colors"
            >
              Tampilkan Semua Produk
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
            {filteredProducts.map((product) => {
              const qtyInCart = cartQuantities[product.id] ?? 0;
              const justAdded = recentlyAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-[#FFFFFF] border border-[#E5DED2] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-18px_rgba(26,22,21,0.22)]"
                >
                  {/* 4:3 Image frame */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EDE4] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
                    aria-label={`Lihat detail ${product.name}`}
                  >
                    <SmartImage
                      src={product.image}
                      fallbackSrc={product.fallbackImage}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Uniform card content */}
                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
                      <span className="font-medium truncate">{product.category}</span>
                      <span className="shrink-0 tabular-nums font-medium">
                        {qtyInCart > 0 ? `${qtyInCart} di keranjang` : product.shortNote}
                      </span>
                    </div>

                    <h3 className="mt-2 text-[16px] font-bold tracking-[-0.015em] text-[#1A1615] leading-snug line-clamp-2 min-h-[2.6em]">
                      {product.name}
                    </h3>

                    <p className="mt-1.5 text-[13px] text-[#57534E] leading-relaxed line-clamp-2 flex-1">
                      {product.description}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-[#EFECE5] flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-1 min-w-0">
                        <span className="text-[16px] font-bold text-[#1A1615] tabular-nums whitespace-nowrap">
                          {formatRupiah(product.price)}
                        </span>
                        <span className="text-[11px] text-[#78716C] truncate">
                          / {product.unit.replace(/^per\s+/i, "")}
                        </span>
                      </div>
                      <span className="text-[10.5px] text-[#78716C] shrink-0">
                        Indikatif
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        aria-label={`Lihat detail ${product.name}`}
                        className="inline-flex items-center justify-center h-10 px-3 text-xs font-semibold text-[#1A1615] bg-[#FAF8F5] border border-[#DDD5C7] rounded-lg hover:bg-[#F2EDE4] transition-colors whitespace-nowrap shrink-0"
                      >
                        Detail
                        <ArrowUpRight className="w-3.5 h-3.5 ml-1 text-[#78716C]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                          justAdded
                            ? "bg-[#D4AF37] text-[#1A1615]"
                            : "bg-[#1A1615] text-[#FAF8F5] hover:bg-[#2E2725]"
                        }`}
                      >
                        {justAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                            Masuk
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                            Tambah
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
