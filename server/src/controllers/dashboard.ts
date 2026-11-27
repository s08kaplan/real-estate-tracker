import { Types } from "mongoose";
import { Buyer } from "../models/Buyer";
import { Property } from "../models/Property";
import { Seller } from "../models/Seller";
import { asyncHandler } from "../utils/asyncHandler";
import { ok } from "../utils/respond";

export const stats = asyncHandler(async (req, res) => {
  const owner = new Types.ObjectId(req.userId);
  const [byStatus, buyers, sellers, recent] = await Promise.all([
    Property.aggregate([
      { $match: { owner } },
      { $group: { _id: "$status", count: { $sum: 1 }, value: { $sum: "$fee" } } },
    ]),
    Buyer.countDocuments({ owner }),
    Seller.countDocuments({ owner }),
    Property.find({ owner }).sort({ createdAt: -1 }).limit(5),
  ]);
  const statusCounts = Object.fromEntries(byStatus.map((s) => [s._id, s.count]));
  ok(res, {
    properties: byStatus.reduce((n, s) => n + s.count, 0),
    statusCounts,
    buyers,
    sellers,
    recent,
  });
});
