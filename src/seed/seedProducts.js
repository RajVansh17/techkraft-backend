import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import { Product } from "../models/Product.js";
import products from "./productsData.js";

dotenv.config();

const seedProducts = async () => {
  await connectDB();

  await Product.deleteMany({});
  await Product.insertMany(products);

  console.log(`Seeded ${products.length} products`);
  process.exit(0);
};

seedProducts().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
