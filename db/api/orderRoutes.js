import express from "express";

import { createOrders, getOrder, getOrders } from "#db/queries/orders";
import getUserFromToken from "#middleware/getUserFromToken";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";
import {
  createOrdersProducts,
  getProductByOrderId,
} from "#db/queries/orders-products";
import { getProduct } from "#db/queries/products";

const router = express.Router();
export default router;

router.use(getUserFromToken);

router.get("/", requireUser, async (req, res) => {
  const orders = await getOrders();

  res.status(200).json(orders);
});

router.post("/", requireUser, requireBody(["date"]), async (req, res) => {
  const { date, note } = req.body;

  const order = await createOrders(date, note, req.user.id);
  res.status(201).json(order);
});

router.get("/:id", requireUser, async (req, res) => {
  const id = Number(req.params.id);
  const orderId = await getOrder(id);

  if (!orderId) {
    return res
      .status(404)
      .json({ error: "product with that id does not exist" });
  }

  if (orderId.user_id !== req.user.id) {
    return res.status(403).json({ error: "forrbidden" });
  }

  res.status(200).json(orderId);
});

router.post(
  "/:id/products",
  requireUser,
  requireBody(["productId", "quantity"]),
  async (req, res) => {
    const id = Number(req.params.id);
    const { productId, quantity } = req.body;

    const order = await getOrder(id);

    if (!order) {
      return res.status(404).json({ error: "order not found" });
    }

    if (order.user_id !== req.user.id) {
      return res.status(403).json({ error: "forrbidden" });
    }

    const product = await getProduct(productId);
    if (!product) {
      return res
        .status(400)
        .json({ error: "Invalid productId: product does not exist" });
    }

    const orderProduct = await createOrdersProducts(id, productId, quantity);

    res.status(201).json(orderProduct);
  }
);

router.get("/:id/products", requireUser, async (req, res) => {
  const orderId = Number(req.params.id);

  const order = await getOrder(orderId);

  if (!order) {
    return res.status(404).json({ error: "order not found" });
  }

  if (order.user_id !== req.user.id) {
    return res.status(403).json({ error: "Forbidden: Not your order" });
  }

  const ordersProducts = await getProductByOrderId(orderId);
  res.status(200).json(ordersProducts);
});
