import Product from "../models/Product.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * @desc    Retrieve all products with optional search, category, price range, and sorting
 * @route   GET /api/products
 */
export const getProducts = asyncHandler(async (req, res) => {
  const { search, category, minPrice, maxPrice, sort } = req.query;
  const query = {};

  if (search && search.trim()) {
    const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    query.name = { $regex: escaped, $options: "i" };
  }

  if (category && category.trim() && category.trim().toLowerCase() !== "all") {
    const escapedCat = category.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    query.category = { $regex: `^${escapedCat}$`, $options: "i" };
  }

  if (minPrice !== undefined && minPrice !== "") {
    const min = Number(minPrice);
    if (!Number.isNaN(min) && min >= 0) {
      query.price = { ...query.price, $gte: min };
    }
  }

  if (maxPrice !== undefined && maxPrice !== "") {
    const max = Number(maxPrice);
    if (!Number.isNaN(max) && max >= 0) {
      query.price = { ...query.price, $lte: max };
    }
  }

  let sortOption = { createdAt: -1 };
  switch (sort) {
    case "price_asc":
      sortOption = { price: 1 };
      break;
    case "price_desc":
      sortOption = { price: -1 };
      break;
    case "name_asc":
      sortOption = { name: 1 };
      break;
    case "name_desc":
      sortOption = { name: -1 };
      break;
    case "newest":
    default:
      sortOption = { createdAt: -1 };
      break;
  }

  const products = await Product.find(query).sort(sortOption).lean();

  res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
});

/**
 * @desc    Retrieve a single product by ID
 * @route   GET /api/products/:id
 */
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).lean();

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
    });
  }

  return res.status(200).json({
    success: true,
    data: product,
  });
});

/**
 * @desc    Create a new product
 * @route   POST /api/products
 */
export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, image, stock } = req.body;

  const product = await Product.create({
    name,
    description,
    price,
    category,
    image,
    stock,
  });

  res.status(201).json({
    success: true,
    message: "Product created successfully.",
    data: product,
  });
});

/**
 * @desc    Update an existing product
 * @route   PUT /api/products/:id
 */
export const updateProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, image, stock } = req.body;

  const updated = await Product.findByIdAndUpdate(
    req.params.id,
    { name, description, price, category, image, stock },
    { new: true, runValidators: true }
  );

  if (!updated) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Product updated successfully.",
    data: updated,
  });
});

/**
 * @desc    Delete a product
 * @route   DELETE /api/products/:id
 */
export const deleteProduct = asyncHandler(async (req, res) => {
  const deleted = await Product.findByIdAndDelete(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: "Product not found.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Product deleted successfully.",
    data: { _id: deleted._id },
  });
});
