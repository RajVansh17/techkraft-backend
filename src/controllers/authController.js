import { User, formatUser } from "../models/User.js";
import { signToken } from "../middleware/auth.js";
import { AppError } from "../middleware/errorHandler.js";

export const register = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    throw new AppError("All fields are required");
  }

  if (password.length < 6) {
    throw new AppError("Password must be at least 6 characters");
  }

  const user = await User.create({ firstName, lastName, email, password });
  const token = signToken(user._id);

  res.status(201).json({ token, user: formatUser(user) });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError("Email and password are required");
  }

  const user = await User.findOne({ email });
  if (!user || !(await user.password === password)) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = signToken(user._id);
  res.json({ token, user: formatUser(user) });
};

export const getMe = async (req, res) => {
  res.json(formatUser(req.user));
};

export const updateMe = async (req, res) => {
  const allowed = [
    "firstName",
    "lastName",
    "phone",
    "address",
    "city",
    "state",
    "pincode",
  ];

  allowed.forEach((field) => {
    if (req.body[field] !== undefined) {
      req.user[field] = req.body[field];
    }
  });

  await req.user.save();
  res.json(formatUser(req.user));
};
