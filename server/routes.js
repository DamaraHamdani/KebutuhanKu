import express from "express";
import { GoogleGenAI } from "@google/genai";
import { APP_CONFIG, formatRupiah } from "../appConfig.js";

const DEFAULT_MODEL = "gemini-helium";
const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_ITEMS = 12;
const MAX_HISTORY_ITEM_LENGTH = 1500;

let cachedClient = null;
let cachedKey = null;

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return null;
  }
  if (!cachedClient || cachedKey !== apiKey) {
    cachedKey = apiKey;
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
  }
  return cachedClient;
}

function buildSystemInstruction() {
  const productCatalog = APP_CONFIG.products
    .map(
      (p) =>
        `- ${p.name} (Kategori: ${p.category}, Kode: ${p.sku}, ${p.priceNote}: ${formatRupiah(p.price)} ${p.unit}): ${p.description}`
    )
    .join("\n");

  const faqList = APP_CONFIG.faq
    .map((item) => `T: ${item.question}\nJ: ${item.answer}`)
    .join("\n\n");

  return [
    `Anda adalah Senior Retail Shopping Consultant untuk ${APP_CONFIG.brandName}.`,
    `Jenis Usaha: ${APP_CONFIG.businessType}.`,
    `Tagline: ${APP_CONFIG.tagline}`,
    `Deskripsi Bisnis: ${APP_CONFIG.description}`,
    "",
    "KATALOG PRODUK RESMI (HARGA BERSIFAT INDIKATIF):",
    productCatalog,
    "",
    "FAQ BISNIS:",
    faqList,
    "",
    "KONTAK PEMESANAN RESMI:",
    `- WhatsApp: ${APP_CONFIG.contact.whatsappDisplay} (https://wa.me/${APP_CONFIG.contact.whatsapp})`,
    `- Email: ${APP_CONFIG.contact.email}`,
    `- Wilayah: ${APP_CONFIG.contact.address}`,
    "",
    "TUGAS & ATURAN WAJIB:",
    "1. Bantu pelanggan menemukan produk yang dibutuhkan dan berikan rekomendasi relevan berdasarkan katalog di atas.",
    "2. Jelaskan kategori, manfaat, dan perbandingan antar pilihan produk dengan jelas.",
    "3. Sebutkan harga hanya sesuai katalog dan selalu beri keterangan bahwa harga bersifat indikatif serta dapat berubah.",
    "4. JANGAN PERNAH mengarang stok real-time, harga baru, promo, diskon, atau kode voucher yang tidak terdaftar.",
    "5. JANGAN PERNAH mengklaim bahwa pesanan atau pembayaran sudah berhasil diproses.",
    "6. Jika informasi belum tersedia (seperti stok aktual, ongkir, atau promo), arahkan pelanggan dengan sopan untuk menghubungi tim KebutuhanKu melalui WhatsApp.",
    "7. Gunakan Bahasa Indonesia yang natural, ramah, sopan, profesional, ringkas, dan mudah dipindai (maksimal 3-4 paragraf singkat atau poin seperlunya).",
    "8. Jangan membalas menggunakan tag HTML atau skrip.",
  ].join("\n");
}

function sanitizeHistory(rawHistory) {
  if (!Array.isArray(rawHistory)) {
    return [];
  }
  return rawHistory
    .slice(-MAX_HISTORY_ITEMS)
    .filter(
      (entry) =>
        entry &&
        typeof entry === "object" &&
        (entry.role === "user" || entry.role === "assistant") &&
        typeof entry.content === "string" &&
        entry.content.trim().length > 0
    )
    .map((entry) => ({
      role: entry.role,
      content: entry.content.trim().slice(0, MAX_HISTORY_ITEM_LENGTH),
    }));
}

function buildDialogueInput(history, currentMessage) {
  if (history.length === 0) {
    return currentMessage;
  }
  const transcript = history
    .map((item) => `${item.role === "user" ? "Pelanggan" : "Konsultan"}: ${item.content}`)
    .join("\n\n");

  return [
    "Riwayat percakapan sebelumnya:",
    transcript,
    "",
    `Pertanyaan terbaru dari Pelanggan:\n${currentMessage}`,
  ].join("\n");
}

function isRetryableError(error) {
  const status = error?.status ?? error?.statusCode;
  return status === 502 || status === 503 || status === 504;
}

async function callGeminiWithRetry(ai, params, maxRetries = 2) {
  let attempt = 0;
  while (true) {
    try {
      return await ai.interactions.create(params);
    } catch (error) {
      attempt += 1;
      if (attempt > maxRetries || !isRetryableError(error)) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 400 * Math.pow(2, attempt - 1)));
    }
  }
}

function mapGeminiError(error) {
  const status = Number(error?.status ?? error?.statusCode ?? 500);
  const rawMessage = typeof error?.message === "string" ? error.message : "";

  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(rawMessage)) {
    return {
      httpStatus: 429,
      code: "RATE_LIMIT",
      message:
        "Layanan konsultasi sedang menerima banyak permintaan. Mohon tunggu beberapa saat atau hubungi kami langsung melalui WhatsApp.",
    };
  }

  if (status === 401 || status === 403 || /PERMISSION_DENIED|API_KEY_INVALID/i.test(rawMessage)) {
    return {
      httpStatus: 503,
      code: "API_KEY_ERROR",
      message:
        "Layanan konsultan sedang mengalami kendala konfigurasi API. Silakan hubungi tim KebutuhanKu melalui WhatsApp untuk bantuan cepat.",
    };
  }

  if (status === 404 || /NOT_FOUND/i.test(rawMessage)) {
    return {
      httpStatus: 502,
      code: "MODEL_UNAVAILABLE",
      message:
        "Layanan konsultasi sementara tidak tersedia. Silakan coba kembali nanti atau hubungi tim kami melalui WhatsApp.",
    };
  }

  return {
    httpStatus: 502,
    code: "UPSTREAM_ERROR",
    message:
      "Maaf, respons belum dapat diproses saat ini. Silakan ulangi pertanyaan Anda atau hubungi kami via WhatsApp.",
  };
}

export function createApiRouter() {
  const router = express.Router();

  // Strict JSON body limit for API routes
  router.use(express.json({ limit: "64kb" }));

  // Handle malformed JSON gracefully
  router.use((err, _req, res, next) => {
    if (err && err.type === "entity.parse.failed") {
      return res.status(400).json({
        error: true,
        code: "INVALID_JSON",
        message: "Format permintaan tidak valid.",
      });
    }
    if (err && err.type === "entity.too.large") {
      return res.status(413).json({
        error: true,
        code: "PAYLOAD_TOO_LARGE",
        message: "Ukuran permintaan melebihi batas yang diizinkan.",
      });
    }
    return next(err);
  });

  // Health check endpoint
  router.get("/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      service: APP_CONFIG.brandName,
      timestamp: new Date().toISOString(),
      aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    });
  });

  // Public whitelabel configuration endpoint (excludes secrets)
  router.get("/config", (_req, res) => {
    res.status(200).json({
      brandName: APP_CONFIG.brandName,
      businessType: APP_CONFIG.businessType,
      tagline: APP_CONFIG.tagline,
      description: APP_CONFIG.description,
      contact: APP_CONFIG.contact,
      categories: APP_CONFIG.categories,
      products: APP_CONFIG.products,
      faq: APP_CONFIG.faq,
    });
  });

  // AI Senior Retail Shopping Consultant endpoint
  router.post("/recommendation", async (req, res) => {
    const rawMessage = req.body?.message;
    if (typeof rawMessage !== "string" || rawMessage.trim().length === 0) {
      return res.status(400).json({
        error: true,
        code: "EMPTY_MESSAGE",
        message: "Silakan tuliskan pertanyaan atau kebutuhan produk Anda terlebih dahulu.",
      });
    }

    const message = rawMessage.trim();
    if (message.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({
        error: true,
        code: "MESSAGE_TOO_LONG",
        message: `Pesan maksimal ${MAX_MESSAGE_LENGTH} karakter.`,
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: true,
        code: "MISSING_API_KEY",
        message:
          "Layanan konsultan belum aktif karena konfigurasi server belum lengkap. Silakan hubungi tim KebutuhanKu melalui WhatsApp.",
      });
    }

    const history = sanitizeHistory(req.body?.history);
    const inputText = buildDialogueInput(history, message);

    try {
      const interaction = await callGeminiWithRetry(ai, {
        model: DEFAULT_MODEL,
        input: inputText,
        system_instruction: buildSystemInstruction(),
        store: false,
      });

      const reply = interaction?.output_text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: true,
          code: "EMPTY_RESPONSE",
          message:
            "Konsultan belum dapat memberikan jawaban saat ini. Silakan coba rumuskan kembali pertanyaan Anda.",
        });
      }

      return res.status(200).json({
        error: false,
        reply,
        model: DEFAULT_MODEL,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      const mapped = mapGeminiError(error);
      console.error("[KebutuhanKu AI Error]", {
        code: mapped.code,
        status: error?.status ?? error?.statusCode,
        message: error?.message,
      });
      return res.status(mapped.httpStatus).json({
        error: true,
        code: mapped.code,
        message: mapped.message,
      });
    }
  });

  // Unknown API routes return consistent JSON 404
  router.use((_req, res) => {
    res.status(404).json({
      error: true,
      code: "NOT_FOUND",
      message: "Endpoint API tidak ditemukan.",
    });
  });

  return router;
}
