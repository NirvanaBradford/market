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
