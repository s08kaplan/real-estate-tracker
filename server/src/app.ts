import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env, isProd } from "./config/env";
import { errorHandler, notFound } from "./middleware/error";
import { requireCsrfHeader } from "./middleware/auth";
import { uploadDir } from "./middleware/upload";
import routes from "./routes";

export const app = express();

// Render sits behind a proxy; needed for secure cookies and correct rate-limit IPs
app.set("trust proxy", 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

app.use(
  "/uploads",
  express.static(uploadDir, {
    maxAge: isProd ? "7d" : 0,
    immutable: isProd,
    setHeaders: (res) => res.setHeader("X-Content-Type-Options", "nosniff"),
  }),
);

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api", requireCsrfHeader, routes);

app.use(notFound);
app.use(errorHandler);
