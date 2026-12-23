import { useEffect, useMemo, useRef, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { APP_CONFIG } from "../appConfig.js";
import { type CartItem, type ProductItem } from "./types/config";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ProductSection } from "./components/ProductSection";
import { AboutSection } from "./components/AboutSection";
import { GallerySection } from "./components/GallerySection";
import { TestimonialsAndFaq } from "./components/TestimonialsAndFaq";
import { Footer } from "./components/Footer";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { CartDrawer } from "./components/CartDrawer";
import { ChatConsultant } from "./components/ChatConsultant";

const CART_STORAGE_KEY = "kebutuhanku_cart_v1";

function loadInitialCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid: CartItem[] = [];
    for (const entry of parsed) {
      const product = APP_CONFIG.products.find((p) => p.id === entry?.productId);
      const quantity = Number(entry?.quantity);
      if (product && Number.isInteger(quantity) && quantity > 0 && quantity <= 99) {
        valid.push({ product, quantity });
      }
    }
    return valid;
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [pendingChatPrompt, setPendingChatPrompt] = useState<string | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const serialized = cartItems.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [cartItems]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartQuantities = useMemo(() => {
    const map: Record<number, number> = {};
    for (const item of cartItems) {
      map[item.product.id] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const showToast = (message: string) => {
    setToastText(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastText(null);
    }, 3500);
  };

  const handleAddToCart = (product: ProductItem, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { product, quantity: Math.min(99, Math.max(1, quantity)) }];
    });
    showToast(`${product.name} ditambahkan ke keranjang.`);
  };

  const handleUpdateQuantity = (productId: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.min(99, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleAskConsultant = (prompt: string) => {
    setPendingChatPrompt(prompt);
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#292524]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />
        <ProductSection
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
          cartQuantities={cartQuantities}
        />
        <AboutSection />
        <GallerySection />
        <TestimonialsAndFaq />
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onAskConsultant={handleAskConsultant}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ChatConsultant
        isOpen={isChatOpen}
        onOpenChange={setIsChatOpen}
        pendingPrompt={pendingChatPrompt}
        onPendingPromptConsumed={() => setPendingChatPrompt(null)}
      />

      {/* Non-intrusive toast with quick link to Cart Drawer */}
      {toastText && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-20 sm:right-auto sm:bottom-6 sm:left-6 z-40 flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-[#1A1615] text-[#FAF8F5] border border-[#D4AF37]/40 shadow-xl animate-drawer-in max-w-md"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ShoppingBag className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="text-xs sm:text-sm truncate">{toastText}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastText(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-semibold text-[#D4AF37] hover:text-[#E8C864] whitespace-nowrap shrink-0 underline underline-offset-2"
          >
            Lihat Keranjang
          </button>
        </div>
      )}
    </div>
  );
}
