import type { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";
import { COOKIE_NAME, verifyToken } from "../utils/token";

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return next(new ApiError(401, "Not authenticated"));
  try {
    req.userId = String(verifyToken(token).sub);
    next();
  } catch {
    next(new ApiError(401, "Session expired"));
  }
}

// Custom header forces a CORS preflight on cross-site requests, which blocks CSRF
export function requireCsrfHeader(req: Request, _res: Response, next: NextFunction) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
  if (req.headers["x-requested-with"] !== "fetch") return next(new ApiError(403, "Missing request header"));
  next();
}
