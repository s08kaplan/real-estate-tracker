import type { NextFunction, Request, Response } from "express";
import { MulterError } from "multer";
import { ZodError } from "zod";
import mongoose from "mongoose";
import { ApiError } from "../utils/ApiError";
import { formatZodIssues } from "./validate";
import { isProd } from "../config/env";

export const notFound = (_req: Request, _res: Response, next: NextFunction) =>
  next(new ApiError(404, "Route not found"));

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ApiError) return res.status(err.status).json({ detail: err.message, errors: err.errors });
  if (err instanceof ZodError)
    return res.status(400).json({ detail: "Validation failed", errors: formatZodIssues(err.issues) });
  if (err instanceof MulterError) return res.status(400).json({ detail: `Upload error: ${err.message}` });
  if (err instanceof mongoose.Error.CastError) return res.status(400).json({ detail: "Invalid id" });
  if ((err as { code?: number })?.code === 11000) return res.status(409).json({ detail: "Already exists" });

  console.error(err);
  res.status(500).json({ detail: isProd ? "Server error" : String((err as Error)?.message ?? err) });
}
