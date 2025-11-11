import express from "express";

import { createOrders, getOrders } from "#db/queries/orders";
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
