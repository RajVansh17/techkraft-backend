import { Cart } from "../models/Cart.js";
import { Product } from "../models/Product.js";
import { Order, generateOrderNumber } from "../models/Order.js";
import { formatOrder } from "../utils/formatOrder.js";
import { AppError } from "../middleware/errorHandler.js";

export const getOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({
    createdAt: -1,
  });
  res.json(orders.map(formatOrder));
};

export const getOrderById = async (req, res) => {
  const order = await Order.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  res.json(formatOrder(order));
};

export const checkout = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart || cart.items.length === 0) {
    throw new AppError("Cart is empty");
  }

  const { address, city, state, pincode, phone } = req.user;

  if (!address || !city || !state || !pincode) {
    throw new AppError("Please complete your shipping address in profile");
  }

  const orderItems = [];
  let total = 0;

  for (const item of cart.items) {
    const product = await Product.findById(item.product);
    if (!product) {
      throw new AppError(`Product ${item.title} is no longer available`);
    }

    orderItems.push({
      product: product._id,
      name: product.title,
      qty: item.quantity,
      price: product.price,
    });

    total += product.price * item.quantity;
  }

  const order = await Order.create({
    user: req.user._id,
    orderNumber: await generateOrderNumber(),
    items: orderItems,
    total,
    status: "Processing",
    shippingAddress: {
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      email: req.user.email,
      phone,
      address,
      city,
      state,
      pincode,
    },
  });

  cart.items = [];
  await cart.save();

  res.status(201).json(formatOrder(order));
};
