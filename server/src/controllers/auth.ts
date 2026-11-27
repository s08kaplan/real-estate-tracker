import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import { env } from "../config/env";
import { User } from "../models/User";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";
import { ok } from "../utils/respond";
import { clearAuthCookie, setAuthCookie } from "../utils/token";

const googleClient = new OAuth2Client(env.GOOGLE_CLIENT_ID);
// compared against when the email is unknown, so response time doesn't reveal which emails exist
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, "An account with this email already exists");
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 12), providers: ["local"] });
  setAuthCookie(res, user.id);
  ok(res, user, "Account created", undefined, 201);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+passwordHash");
  const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !user.passwordHash || !valid) throw new ApiError(401, "Invalid email or password");
  setAuthCookie(res, user.id);
  ok(res, user, "Logged in");
});

export const google = asyncHandler(async (req, res) => {
  if (!env.GOOGLE_CLIENT_ID) throw new ApiError(501, "Google login is not configured");
  const ticket = await googleClient
    .verifyIdToken({ idToken: req.body.credential, audience: env.GOOGLE_CLIENT_ID })
    .catch(() => null);
  const p = ticket?.getPayload();
  if (!p?.sub || !p.email || !p.email_verified) throw new ApiError(401, "Google sign-in failed");

  const email = p.email.toLowerCase();
  let user = await User.findOne({ $or: [{ googleId: p.sub }, { email }] });
  if (!user) {
    user = await User.create({ name: p.name ?? email, email, googleId: p.sub, avatarUrl: p.picture, providers: ["google"] });
  } else if (!user.googleId) {
    // email is verified by Google, so linking to the existing local account is safe
    user.googleId = p.sub;
    user.avatarUrl ??= p.picture;
    if (!user.providers.includes("google")) user.providers.push("google");
    await user.save();
  }
  setAuthCookie(res, user.id);
  ok(res, user, "Logged in with Google");
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res);
  ok(res, null, "Logged out");
});

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) {
    clearAuthCookie(res);
    throw new ApiError(401, "Not authenticated");
  }
  ok(res, user);
});
