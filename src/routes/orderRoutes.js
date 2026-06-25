import { Router } from "express";
import {
  getOrders,
  getOrderById,
  checkout,
} from "../controllers/orderController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);

router.get("/", getOrders);
router.post("/checkout", checkout);
router.get("/:id", getOrderById);

export default router;
