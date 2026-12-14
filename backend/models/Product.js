import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required."],
      trim: true,
      minlength: [2, "Product name must be at least 2 characters."],
      maxlength: [120, "Product name cannot exceed 120 characters."],
    },
    description: {
      type: String,
      required: [true, "Product description is required."],
      trim: true,
      minlength: [10, "Description must be at least 10 characters."],
      maxlength: [2000, "Description cannot exceed 2000 characters."],
    },
    price: {
      type: Number,
      required: [true, "Product price is required."],
      min: [0, "Price cannot be negative."],
    },
    category: {
      type: String,
      required: [true, "Product category is required."],
      trim: true,
      minlength: [2, "Category must be at least 2 characters."],
      maxlength: [60, "Category cannot exceed 60 characters."],
    },
    image: {
      type: String,
      required: [true, "Product image URL or path is required."],
      trim: true,
    },
    stock: {
      type: Number,
      required: [true, "Stock quantity is required."],
      min: [0, "Stock cannot be negative."],
      validate: {
        validator: Number.isInteger,
        message: "Stock must be a whole integer.",
      },
    },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ name: "text", description: "text" });
productSchema.index({ category: 1, price: 1 });

const Product = mongoose.model("Product", productSchema);

export default Product;
