import db from "#db/client";

export async function createOrders(date, note, userId) {
  const sql = `   
    INSERT INTO orders (date, note, user_id)
     VALUES ($1, $2, $3)
     RETURNING *;
    `;
  const {
    rows: [orders],
  } = await db.query(sql, [date, note, userId]);
  return orders;
}

export async function getOrders() {
  const sql = `
  SELECT * FROM orders;
  `;
  const { rows: orders } = await db.query(sql);
  return orders;
}

export async function getOrder(id) {
  const sql = `
  SELECT * FROM orders WHERE id = $1;
  `;
  const { rows } = await db.query(sql, [id]);
  return rows[0];
}
