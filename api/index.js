import express from "express";
import { createApiRouter } from "../server/routes.js";

const app = express();
const apiRouter = createApiRouter();

app.disable("x-powered-by");

app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// Handle both /api/* and rewritten root-relative serverless paths
app.use("/api", apiRouter);
app.use("/", apiRouter);

app.use((err, _req, res, _next) => {
  console.error("[KebutuhanKu Vercel API Error]", err?.message || err);
  if (res.headersSent) {
    return;
  }
  res.status(500).json({
    error: true,
    code: "INTERNAL_ERROR",
    message: "Terjadi kesalahan pada server. Silakan coba kembali beberapa saat lagi.",
  });
});

export default app;
