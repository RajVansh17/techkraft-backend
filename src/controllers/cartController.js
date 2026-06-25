import { Cart } from "../models/Cart.js";
import { Product } from "../models/Product.js";
import { formatCartItem } from "../utils/formatCartItem.js";
import { AppError } from "../middleware/errorHandler.js";

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

export const getCart = async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  res.json(cart.items.map(formatCartItem));
};

export const addCartItem = async (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    throw new AppError("productId is required");
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  const cart = await getOrCreateCart(req.user._id);
  const existing = cart.items.find(
    (item) => item.product.toString() === productId
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({
      product: product._id,
      quantity,
      title: product.title,
      price: product.price,
      image: product.image,
    });
  }

  await cart.save();
  res.json(cart.items.map(formatCartItem));
};

export const updateCartItem = async (req, res) => {
  const { quantity } = req.body;
  const { productId } = req.params;

  if (quantity === undefined) {
    throw new AppError("quantity is required");
  }

  const cart = await getOrCreateCart(req.user._id);
  const index = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );

  if (index === -1) {
    throw new AppError("Item not in cart", 404);
  }

  if (quantity < 1) {
    cart.items.splice(index, 1);
  } else {
    cart.items[index].quantity = quantity;
  }

  await cart.save();
  res.json(cart.items.map(formatCartItem));
};

export const removeCartItem = async (req, res) => {
  const { productId } = req.params;
  const cart = await getOrCreateCart(req.user._id);

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId
  );

  await cart.save();
  res.json(cart.items.map(formatCartItem));
};

export const clearCart = async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  await cart.save();
  res.json([]);
};
