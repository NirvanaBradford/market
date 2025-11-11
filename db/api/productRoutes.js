import {
  getProducts,
  getProduct,
  getOrdersByProductAndUser,
} from "#db/queries/products";
import requireUser from "#middleware/requireUser";
import getUserFromToken from "#middleware/getUserFromToken";
import express from "express";
const router = express.Router();
export default router;

router.use(getUserFromToken);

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

router.get("/:id/orders", requireUser, async (req, res) => {
  const productId = Number(req.params.id);

  const product = await getProduct(productId);
  if (!product) {
    return res.status(404).json({ error: "product not found" });
  }

  const orders = await getOrdersByProductAndUser(productId, req.user.id);
  res.status(200).json(orders);
});
