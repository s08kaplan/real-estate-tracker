import { Types } from "mongoose";
import { Buyer } from "../models/Buyer";
import { Property } from "../models/Property";
import { Seller } from "../models/Seller";
import { MAX_IMAGES, removeFiles } from "../middleware/upload";
import { propertySchema, propertyUpdateSchema } from "../schemas/property";
import { ApiError } from "../utils/ApiError";
import { asyncHandler } from "../utils/asyncHandler";
import { escapeRegex, ok, parsePagination } from "../utils/respond";

const SORTS: Record<string, Record<string, 1 | -1>> = {
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  fee_asc: { fee: 1 },
  fee_desc: { fee: -1 },
};

const uploaded = (req: { files?: unknown }) => (Array.isArray(req.files) ? (req.files as Express.Multer.File[]) : []);

// multipart: JSON goes in a `data` field, files in `images`
function parseData(raw: unknown) {
  try {
    return JSON.parse(String(raw ?? "{}"));
  } catch {
    throw new ApiError(400, "Invalid JSON in `data` field");
  }
}

async function assertLinksOwned(owner: string, seller?: string | null, buyer?: string | null) {
  if (seller && !(await Seller.exists({ _id: seller, owner }))) throw new ApiError(400, "Seller not found");
  if (buyer && !(await Buyer.exists({ _id: buyer, owner }))) throw new ApiError(400, "Buyer not found");
}

export const list = asyncHandler(async (req, res) => {
  const { page, limit, skip } = parsePagination(req.query);
  const q = req.query as Record<string, string | undefined>;
  const filter: Record<string, unknown> = { owner: req.userId };
  if (q.status) filter.status = q.status;
  if (q.listingType) filter.listingType = q.listingType;
  if (q.propertyType) filter.propertyType = q.propertyType;
  if (q.minFee || q.maxFee) filter.fee = { ...(q.minFee && { $gte: +q.minFee }), ...(q.maxFee && { $lte: +q.maxFee }) };
  if (q.q) {
    const rx = new RegExp(escapeRegex(q.q.slice(0, 60)), "i");
    filter.$or = [{ title: rx }, { "address.city": rx }, { "address.district": rx }];
  }
  const [items, total] = await Promise.all([
    Property.find(filter)
      .sort(SORTS[q.sort ?? "newest"] ?? SORTS.newest)
      .skip(skip)
      .limit(limit)
      .populate("seller", "fullName")
      .populate("buyer", "fullName"),
    Property.countDocuments(filter),
  ]);
  ok(res, items, "OK", { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) });
});

export const getOne = asyncHandler(async (req, res) => {
  const doc = await Property.findOne({ _id: req.params.id, owner: req.userId })
    .populate("seller", "fullName contacts")
    .populate("buyer", "fullName contacts");
  if (!doc) throw new ApiError(404, "Property not found");
  ok(res, doc);
});

export const create = asyncHandler(async (req, res) => {
  const files = uploaded(req);
  try {
    const input = propertySchema.parse(parseData(req.body.data));
    await assertLinksOwned(req.userId!, input.seller, input.buyer);
    const doc = await Property.create({
      ...input,
      seller: input.seller || undefined,
      buyer: input.buyer || undefined,
      owner: req.userId,
      images: files.map((f) => ({ url: `/uploads/${f.filename}`, filename: f.filename })),
    });
    ok(res, doc, "Property created", undefined, 201);
  } catch (e) {
    await removeFiles(files.map((f) => f.filename)); // don't leave orphan files on failure
    throw e;
  }
});

export const update = asyncHandler(async (req, res) => {
  const files = uploaded(req);
  try {
    const { keepImageIds, ...input } = propertyUpdateSchema.parse(parseData(req.body.data));
    const doc = await Property.findOne({ _id: req.params.id, owner: req.userId });
    if (!doc) throw new ApiError(404, "Property not found");
    await assertLinksOwned(req.userId!, input.seller, input.buyer);

    const keep = keepImageIds ? new Set(keepImageIds) : null;
    const removed = keep ? doc.images.filter((i) => !keep.has(String(i._id))) : [];
    const kept = doc.images.length - removed.length;
    if (kept + files.length > MAX_IMAGES) throw new ApiError(400, `At most ${MAX_IMAGES} images per property`);

    const { seller, buyer, ...rest } = input;
    doc.set(rest);
    if (seller !== undefined) doc.seller = (seller ? new Types.ObjectId(seller) : undefined) as never;
    if (buyer !== undefined) doc.buyer = (buyer ? new Types.ObjectId(buyer) : undefined) as never;
    if (removed.length) doc.images = doc.images.filter((i) => !removed.includes(i)) as never;
    files.forEach((f) => doc.images.push({ url: `/uploads/${f.filename}`, filename: f.filename }));
    await doc.save();

    await removeFiles(removed.map((i) => i.filename));
    ok(res, doc, "Property updated");
  } catch (e) {
    await removeFiles(files.map((f) => f.filename));
    throw e;
  }
});

export const remove = asyncHandler(async (req, res) => {
  const doc = await Property.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!doc) throw new ApiError(404, "Property not found");
  await removeFiles(doc.images.map((i) => i.filename));
  ok(res, null, "Property deleted");
});
