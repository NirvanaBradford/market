import { getProducts, getProduct } from "#db/queries/products";
import express from "express";
const router = express.Router();
export default router;

router.get("/", async (req, res) => {
  const products = await getProducts();
  res.status(200).json(products);
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const product = await getProduct(id);
  if (!product) {
    return res
      .status(404)
      .json({ error: "product with that id does not exist" });
  }

  res.status(200).json(product);
});
