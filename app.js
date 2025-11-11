import express from "express";
import productRouter from "./db/api/productRoutes.js";
import userRouter from "./db/api/userRoutes.js";
import orderRouter from "./db/api/orderRoutes.js";
const app = express();

app.use(express.json());

app.use("/users", userRouter);
app.use("/products", productRouter);
app.use("/orders", orderRouter);

app.listen(3000, () => console.log("server running on port 3000"));

app.use((err, req, res, next) => {
  console.error("Error caused by middleware---:", err.message);
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error!!",
  });
});

export default app;
