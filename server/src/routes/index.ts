import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as auth from "../controllers/auth";
import * as property from "../controllers/property";
import { stats } from "../controllers/dashboard";
import { createPartyController } from "../controllers/party";
import { requireAuth } from "../middleware/auth";
import { uploadImages } from "../middleware/upload";
import { validate } from "../middleware/validate";
import { Buyer } from "../models/Buyer";
import { Seller } from "../models/Seller";
import { googleSchema, loginSchema, registerSchema } from "../schemas/auth";
import { buyerSchema, sellerSchema } from "../schemas/party";

const router = Router();

// auth
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false });
router.post("/auth/register", authLimiter, validate(registerSchema), auth.register);
router.post("/auth/login", authLimiter, validate(loginSchema), auth.login);
router.post("/auth/google", authLimiter, validate(googleSchema), auth.google);
router.post("/auth/logout", auth.logout);
router.get("/auth/me", requireAuth, auth.me);

// everything below needs a session
router.use(requireAuth);
router.get("/dashboard", stats);

router.get("/properties", property.list);
router.get("/properties/:id", property.getOne);
router.post("/properties", uploadImages, property.create);
router.patch("/properties/:id", uploadImages, property.update);
router.delete("/properties/:id", property.remove);

function mountParty(path: string, ctrl: ReturnType<typeof createPartyController>, schema: typeof buyerSchema | typeof sellerSchema) {
  router.get(`/${path}`, ctrl.list);
  router.get(`/${path}/:id`, ctrl.getOne);
  router.post(`/${path}`, validate(schema), ctrl.create);
  router.patch(`/${path}/:id`, ctrl.update(schema));
  router.delete(`/${path}/:id`, ctrl.remove);
}
mountParty("buyers", createPartyController(Buyer, "Buyer", "buyer"), buyerSchema);
mountParty("sellers", createPartyController(Seller, "Seller", "seller"), sellerSchema);

export default router;
