import Product from "../models/Product.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * @desc    Retrieve distinct categories with product counts and representative image
 * @route   GET /api/categories
 */
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Product.aggregate([
    {
      $group: {
        _id: "$category",
        count: { $sum: 1 },
        minPrice: { $min: "$price" },
        maxPrice: { $max: "$price" },
        sampleImage: { $first: "$image" },
      },
    },
    {
      $project: {
        _id: 0,
        name: "$_id",
        count: 1,
        minPrice: 1,
        maxPrice: 1,
        sampleImage: 1,
      },
    },
    { $sort: { name: 1 } },
  ]);

  res.status(200).json({
    success: true,
    count: categories.length,
    data: categories,
  });
});
