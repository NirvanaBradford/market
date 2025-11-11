import express from "express";

import { createOrders } from "#db/queries/orders";
import getUserFromToken from "#middleware/getUserFromToken";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";

const router = express.Router();
export default router;

router.use(getUserFromToken);

router.post("/", requireUser, requireBody(["date"]), async (req, res) => {
  const { date, note } = req.body;

  const order = await createOrders(date, note, req.user.id);
  res.status(201).json(order);
});
