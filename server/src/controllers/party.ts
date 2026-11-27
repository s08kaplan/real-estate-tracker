import type { Model } from "mongoose";
import type { ZodTypeAny } from "zod";
import { Property } from "../models/Property";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";
import { escapeRegex, ok, parsePagination } from "../utils/respond";

// One controller factory for Buyer and Seller: they share the same CRUD shape
export function createPartyController(TypedModel: Model<any>, label: "Buyer" | "Seller", linkField: "buyer" | "seller") {
  // Buyer and Seller models share the same operations; typing them as one generic model fights Mongoose's overloads
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Model: any = TypedModel;

  const list = asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const { q, status } = req.query as Record<string, string | undefined>;
    const filter: Record<string, unknown> = { owner: req.userId };
    if (status) filter.status = status;
    if (q) {
      const rx = new RegExp(escapeRegex(q.slice(0, 60)), "i");
      filter.$or = [{ fullName: rx }, { companyName: rx }, { "contacts.value": rx }];
    }
    const [items, total] = await Promise.all([
      Model.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Model.countDocuments(filter),
    ]);
    ok(res, items, "OK", { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) });
  });

  const getOne = asyncHandler(async (req, res) => {
    const doc = await Model.findOne({ _id: req.params.id, owner: req.userId });
    if (!doc) throw new ApiError(404, `${label} not found`);
    ok(res, doc);
  });

  const create = asyncHandler(async (req, res) => {
    const doc = await Model.create({ ...req.body, owner: req.userId });
    ok(res, doc, `${label} created`, undefined, 201);
  });

  const update = (schema: ZodTypeAny) =>
    asyncHandler(async (req, res) => {
      const body = schema.parse(req.body);
      const filter: Record<string, unknown> = { _id: req.params.id, owner: req.userId };
      const doc = await Model.findOneAndUpdate(filter, body, { new: true, runValidators: true });
      if (!doc) throw new ApiError(404, `${label} not found`);
      ok(res, doc, `${label} updated`);
    });

  const remove = asyncHandler(async (req, res) => {
    if (await Property.exists({ [linkField]: req.params.id, owner: req.userId }))
      throw new ApiError(409, `${label} is linked to properties. Unlink them first.`);
    const doc = await Model.findOneAndDelete({ _id: req.params.id, owner: req.userId });
    if (!doc) throw new ApiError(404, `${label} not found`);
    ok(res, null, `${label} deleted`);
  });

  return { list, getOne, create, update, remove };
}
