import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    details: { type: String, default: "Product Details:" },
  },
  { timestamps: true }
);

export const Product = mongoose.model("Product", productSchema);
