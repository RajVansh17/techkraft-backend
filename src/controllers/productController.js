import { Product } from "../models/Product.js";
import { formatProduct } from "../utils/formatProduct.js";
import { AppError } from "../middleware/errorHandler.js";

export const getProducts = async (req, res) => {
  const products = await Product.find().sort({ createdAt: 1 });
  res.json(products.map(formatProduct));
};

export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  res.json(formatProduct(product));
};
