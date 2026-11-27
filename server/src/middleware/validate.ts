import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";
import { ApiError } from "../utils/ApiError";

export function formatZodIssues(issues: { path: PropertyKey[]; message: string }[]) {
  const errors: Record<string, string> = {};
  for (const i of issues) errors[i.path.join(".") || "_"] ??= i.message;
  return errors;
}

export const validate =
  (schema: ZodTypeAny) => (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) return next(new ApiError(400, "Validation failed", formatZodIssues(result.error.issues)));
    req.body = result.data;
    next();
  };
