import express from "express";

import { createOrders, getOrder, getOrders } from "#db/queries/orders";
import getUserFromToken from "#middleware/getUserFromToken";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";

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
