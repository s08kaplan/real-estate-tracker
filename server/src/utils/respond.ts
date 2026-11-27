import type { Response } from "express";

// Same envelope the frontend unwraps everywhere: { data, detail, meta? }
export function ok<T>(res: Response, data: T, detail = "OK", meta?: object, status = 200) {
  return res.status(status).json({ data, detail, ...(meta ? { meta } : {}) });
}

export function parsePagination(query: Record<string, unknown>) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));
  return { page, limit, skip: (page - 1) * limit };
}

export const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
