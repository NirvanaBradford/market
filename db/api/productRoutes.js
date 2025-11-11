import { getProducts } from "#db/queries/products";
import express from "express";
const router = express.Router();
export default router;

router.get("/", async (req, res) => {
  const products = await getProducts();
  res.status(200).json(products);
});
