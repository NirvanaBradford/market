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
