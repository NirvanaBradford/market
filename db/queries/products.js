import db from "#db/client";

export async function createProducts(title, description, price) {
  const sql = `
    INSERT INTO products (title, description, price)
    VALUES ($1, $2, $3)
    RETURNING *;
    `;
  const {
    rows: [products],
  } = await db.query(sql, [title, description, price]);
  return products;
}

export async function getProducts() {
  const sql = `
  SELECT * FROM products;
  `;
  const { rows: products } = await db.query(sql);
  return products;
}

export async function getProduct(id) {
  const sql = `
  SELECT * FROM products WHERE id = $1;
  `;
  const { rows } = await db.query(sql, [id]);
  return rows[0];
}

export async function getOrdersByProductAndUser(productId, userId) {
  const sql = `
  SELECT orders.* FROM orders_products JOIN orders ON orders_products.order_id = orders.id WHERE orders_products.product_id = $1 AND orders.user_id = $2;
  `;
  const { rows } = await db.query(sql, [productId, userId]);
  return rows;
}
