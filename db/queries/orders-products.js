import db from "#db/client";

export async function createOrdersProducts(orderId, productId, quantity) {
  const sql = `
    INSERT INTO orders_products (order_id, product_id, quantity)
    VALUES ($1, $2, $3)
    RETURNING *;
    `;
  const {
    rows: [orderProduct],
  } = await db.query(sql, [orderId, productId, quantity]);
  return orderProduct;
}

export async function getProductByOrderId(id) {
  const sql = `
  SELECT products.* FROM orders_products JOIN products ON orders_products.product_id = products.id WHERE orders_products.order_id = $1
  `;

  const { rows } = await db.query(sql, [id]);
  return rows;
}
