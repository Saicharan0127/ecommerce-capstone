import { Router } from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { validateObjectId, validateProductPayload } from "../middleware/validateProduct.js";

const router = Router();

router.route("/").get(getProducts).post(validateProductPayload, createProduct);

router
  .route("/:id")
  .get(validateObjectId, getProductById)
  .put(validateObjectId, validateProductPayload, updateProduct)
  .delete(validateObjectId, deleteProduct);

export default router;
