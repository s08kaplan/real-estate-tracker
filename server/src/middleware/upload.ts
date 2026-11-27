import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import multer from "multer";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";

export const uploadDir = path.resolve(env.UPLOAD_DIR);
fs.mkdirSync(uploadDir, { recursive: true });

// extension comes from the verified mimetype, never from the client file name
const EXT: Record<string, string> = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };

export const MAX_IMAGES = 10;

export const uploadImages = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (_req, file, cb) => cb(null, `${randomUUID()}${EXT[file.mimetype]}`),
  }),
  fileFilter: (_req, file, cb) =>
    EXT[file.mimetype] ? cb(null, true) : cb(new ApiError(400, "Only JPG, PNG or WebP images are allowed")),
  limits: { fileSize: 5 * 1024 * 1024, files: MAX_IMAGES },
}).array("images", MAX_IMAGES);

export async function removeFiles(filenames: string[]) {
  await Promise.all(filenames.map((f) => fs.promises.rm(path.join(uploadDir, path.basename(f)), { force: true })));
}
