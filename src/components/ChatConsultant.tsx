import { useEffect, useRef, useState } from "react";
import {
  MessageSquareText,
  X,
  Send,
  RotateCcw,
  Loader2,
  AlertCircle,
  MessageCircle,
} from "lucide-react";
import { APP_CONFIG, buildWhatsAppUrl } from "../../appConfig.js";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
}

interface ChatConsultantProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  pendingPrompt: string | null;
  onPendingPromptConsumed: () => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: `Selamat datang di ${APP_CONFIG.brandName}. Saya konsultan belanja Anda untuk membantu memilih produk, membandingkan kategori, atau memberikan informasi harga indikatif. Apa yang sedang Anda butuhkan hari ini?`,
};

function renderFormattedParagraphs(text: string) {
  return text.split(/\n{2,}/).map((block, blockIdx) => {
    const lines = block.split("\n").filter((line) => line.trim().length > 0);
    return (
      <div key={blockIdx} className={blockIdx > 0 ? "mt-2.5" : ""}>
        {lines.map((line, lineIdx) => (
          <p key={lineIdx} className={lineIdx > 0 ? "mt-1" : ""}>
            {line}
          </p>
        ))}
      </div>
    );
  });
}

export function ChatConsultant({
  isOpen,
  onOpenChange,
  pendingPrompt,
  onPendingPromptConsumed,
}: ChatConsultantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onOpenChange]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    setLastFailedPrompt(null);
    setInput("");

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };

    const historyForRequest = messages
      .filter((m) => m.id !== "welcome" && !m.isError)
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: historyForRequest,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data || data.error || typeof data.reply !== "string") {
        const errorMsg =
          data?.message ||
          "Maaf, konsultasi belum dapat diproses saat ini. Silakan coba kembali atau hubungi kami melalui WhatsApp.";
        setLastFailedPrompt(text);
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: "assistant",
            content: errorMsg,
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch {
      setLastFailedPrompt(text);
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content:
            "Koneksi ke layanan konsultasi terputus. Silakan periksa jaringan Anda atau hubungi tim KebutuhanKu melalui WhatsApp.",
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && pendingPrompt) {
      const promptToSend = pendingPrompt;
      onPendingPromptConsumed();
      void sendMessage(promptToSend);
    }
  }, [isOpen, pendingPrompt]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setLastFailedPrompt(null);
    setInput("");
  };

  const showQuickQuestions = messages.length === 1 && !isLoading;

  return (
    <>
      {/* Floating compact trigger button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Buka Konsultan Belanja KebutuhanKu"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-xl bg-[#1A1615] text-[#FAF8F5] shadow-[0_12px_28px_-8px_rgba(26,22,21,0.45)] border border-[#D4AF37]/45 hover:bg-[#2E2725] transition-all duration-200 hover:-translate-y-0.5"
        >
          <MessageSquareText className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span className="text-sm font-semibold whitespace-nowrap hidden sm:inline">
            Konsultan Belanja
          </span>
        </button>
      )}

      {/* Interactive Chat Drawer / Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 flex items-end sm:items-stretch justify-end bg-[#1A1615]/50 sm:bg-transparent animate-panel-fade"
          onClick={() => onOpenChange(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label="Konsultan Belanja KebutuhanKu"
            onClick={(event) => event.stopPropagation()}
            className="w-full sm:w-[400px] h-[86vh] sm:h-[580px] sm:max-h-[calc(100vh-4rem)] flex flex-col bg-[#FAF8F5] sm:rounded-2xl rounded-t-2xl border border-[#DDD5C7] shadow-2xl overflow-hidden animate-drawer-in"
          >
            {/* Header */}
            <header className="px-5 py-4 bg-[#1A1615] text-[#FAF8F5] flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <h2 className="text-[15px] font-semibold leading-tight truncate">
                  Konsultan Belanja {APP_CONFIG.brandName}
                </h2>
                <p className="text-xs text-[#D6D0C6] mt-0.5 truncate">
                  Rekomendasi produk &amp; info katalog
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Mulai percakapan baru"
                  aria-label="Mulai percakapan baru"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#D6D0C6] hover:text-[#FAF8F5] hover:bg-[#FAF8F5]/10 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Tutup jendela konsultan"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#D6D0C6] hover:text-[#FAF8F5] hover:bg-[#FAF8F5]/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </header>

            {/* Message list */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[86%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${
                        isUser
                          ? "bg-[#1A1615] text-[#FAF8F5] rounded-br-sm"
                          : msg.isError
                          ? "bg-[#FEF2F2] text-[#7F1D1D] border border-[#FECACA] rounded-bl-sm"
                          : "bg-[#FFFFFF] text-[#292524] border border-[#E5DED2] rounded-bl-sm"
                      }`}
                    >
                      {msg.isError && (
                        <div className="flex items-center gap-1.5 font-semibold text-xs mb-1.5 text-[#991B1B]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>Gagal Memuat Respons</span>
                        </div>
                      )}
                      {renderFormattedParagraphs(msg.content)}
                      {msg.isError && (
                        <div className="mt-3 pt-2.5 border-t border-[#FECACA] flex flex-wrap items-center gap-2">
                          {lastFailedPrompt && (
                            <button
                              type="button"
                              onClick={() => void sendMessage(lastFailedPrompt)}
                              className="text-xs font-semibold text-[#7F1D1D] underline underline-offset-2 hover:text-[#450A0A]"
                            >
                              Coba lagi
                            </button>
                          )}
                          <a
                            href={buildWhatsAppUrl(
                              lastFailedPrompt
                                ? `Halo ${APP_CONFIG.brandName}, saya ingin bertanya: ${lastFailedPrompt}`
                                : undefined
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A1615] bg-[#FFFFFF] border border-[#DDD5C7] rounded-md px-2.5 py-1 hover:bg-[#FAF8F5]"
                          >
                            <MessageCircle className="w-3 h-3 text-[#B89122]" />
                            Lanjut via WhatsApp
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {showQuickQuestions && (
                <div className="pt-2 space-y-2">
                  <p className="text-[11px] font-semibold tracking-[0.04em] text-[#78716C] px-1">
                    Pertanyaan Cepat
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {APP_CONFIG.quickQuestions.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => void sendMessage(question)}
                        className="text-left text-[13px] text-[#292524] bg-[#FFFFFF] border border-[#E5DED2] rounded-xl px-3.5 py-2.5 hover:border-[#D4AF37] hover:bg-[#FDFBF7] transition-colors"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-[#FFFFFF] border border-[#E5DED2] px-4 py-3 text-xs text-[#57534E]">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B89122]" />
                    <span>Menyiapkan rekomendasi...</span>
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="p-3.5 bg-[#FFFFFF] border-t border-[#E5DED2] shrink-0"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  maxLength={1000}
                  placeholder="Tanyakan produk atau kebutuhan Anda..."
                  aria-label="Tulis pesan untuk konsultan belanja"
                  disabled={isLoading}
                  className="flex-1 h-11 px-3.5 text-sm bg-[#FAF8F5] text-[#1A1615] placeholder:text-[#78716C] border border-[#DDD5C7] rounded-lg focus:border-[#D4AF37] focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isLoading || input.trim().length === 0}
                  aria-label="Kirim pesan"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#1A1615] text-[#D4AF37] hover:bg-[#2E2725] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-2 text-[11px] text-[#78716C] text-center">
                Harga &amp; stok bersifat indikatif. Pemesanan dikonfirmasi via WhatsApp.
              </p>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
