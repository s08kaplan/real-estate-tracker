import jwt from "jsonwebtoken";
import type { CookieOptions, Response } from "express";
import { env, isProd } from "../config/env";

export const COOKIE_NAME = "token";
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProd,
  // cross-site (client and API on different domains) needs "none" + secure
  sameSite: isProd && !env.COOKIE_DOMAIN ? "none" : "lax",
  domain: env.COOKIE_DOMAIN || undefined,
  path: "/",
};

export const signToken = (userId: string) =>
  jwt.sign({ sub: userId }, env.JWT_SECRET, { expiresIn: "7d" });

export const verifyToken = (token: string) =>
  jwt.verify(token, env.JWT_SECRET) as jwt.JwtPayload;

export const setAuthCookie = (res: Response, userId: string) =>
  res.cookie(COOKIE_NAME, signToken(userId), { ...cookieOptions, maxAge: MAX_AGE_MS });

export const clearAuthCookie = (res: Response) => res.clearCookie(COOKIE_NAME, cookieOptions);
