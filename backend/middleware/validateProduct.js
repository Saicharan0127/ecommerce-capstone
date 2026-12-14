import mongoose from "mongoose";

/**
 * Validate MongoDB ObjectId route parameter.
 */
export function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID format.",
    });
  }
  return next();
}

/**
 * Validate product body fields for POST and PUT requests.
 */
export function validateProductPayload(req, res, next) {
  const { name, description, price, category, image, stock } = req.body;
  const errors = [];

  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 120) {
    errors.push("Product name must be between 2 and 120 characters.");
  }

  if (
    typeof description !== "string" ||
    description.trim().length < 10 ||
    description.trim().length > 2000
  ) {
    errors.push("Product description must be between 10 and 2000 characters.");
  }

  const parsedPrice = Number(price);
  if (price === undefined || price === null || price === "" || Number.isNaN(parsedPrice) || parsedPrice < 0) {
    errors.push("Price must be a valid non-negative number.");
  }

  if (typeof category !== "string" || category.trim().length < 2 || category.trim().length > 60) {
    errors.push("Category must be between 2 and 60 characters.");
  }

  if (typeof image !== "string" || image.trim().length === 0) {
    errors.push("Product image URL or path is required.");
  } else {
    const trimmedImg = image.trim();
    const validImageRef =
      trimmedImg.startsWith("/images/") ||
      trimmedImg.startsWith("https://") ||
      trimmedImg.startsWith("http://");
    if (!validImageRef) {
      errors.push("Image must be an http(s) URL or a local /images/ asset path.");
    }
  }

  const parsedStock = Number(stock);
  if (
    stock === undefined ||
    stock === null ||
    stock === "" ||
    !Number.isInteger(parsedStock) ||
    parsedStock < 0
  ) {
    errors.push("Stock must be a non-negative whole integer.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors[0],
      errors,
    });
  }

  req.body.name = name.trim();
  req.body.description = description.trim();
  req.body.price = parsedPrice;
  req.body.category = category.trim();
  req.body.image = image.trim();
  req.body.stock = parsedStock;

  return next();
}
