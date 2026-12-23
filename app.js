import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createApiRouter } from "./server/routes.js";
import { APP_CONFIG } from "./appConfig.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";

app.disable("x-powered-by");

// Baseline security headers (without X-Frame-Options to remain iframe-compatible)
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// Mount API routes BEFORE static assets & SPA fallback
app.use("/api", createApiRouter());

// Resolve production build directory (supports both root dist/ and client/dist/)
const rootDistDir = path.resolve(__dirname, "dist");
const clientDistDir = path.resolve(__dirname, "client", "dist");
const staticDir = fs.existsSync(path.join(rootDistDir, "index.html"))
  ? rootDistDir
  : clientDistDir;
const indexHtmlPath = path.join(staticDir, "index.html");

if (fs.existsSync(staticDir)) {
  app.use(
    express.static(staticDir, {
      maxAge: "1h",
      index: false,
    })
  );
}

// Express 4 SPA catch-all fallback route (excludes /api)
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) {
    return next();
  }
  if (!fs.existsSync(indexHtmlPath)) {
    return res
      .status(503)
      .send("Build frontend belum tersedia. Jalankan `npm run build` terlebih dahulu.");
  }
  return res.sendFile(indexHtmlPath);
});

// Centralized error handler
app.use((err, _req, res, _next) => {
  console.error("[KebutuhanKu Server Error]", err?.message || err);
  if (res.headersSent) {
    return;
  }
  res.status(500).json({
    error: true,
    code: "INTERNAL_ERROR",
    message: "Terjadi kesalahan pada server. Silakan coba kembali beberapa saat lagi.",
  });
});

app.listen(PORT, HOST, () => {
  console.log(`${APP_CONFIG.brandName} server berjalan di http://${HOST}:${PORT}`);
});
