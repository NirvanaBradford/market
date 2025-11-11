import db from "#db/client";
import { createUsers } from "./queries/users.js";
import { createProducts } from "./queries/products.js";
import { createOrders } from "./queries/orders.js";
import { createOrdersProducts } from "./queries/orders-products.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  const user1 = await createUsers("Ava", "password123");
  const user2 = await createUsers("Tim", "password456");

  const products = [
    await createProducts(
      "Wireless Mouse",
      "Ergonomic 2.4GHz wireless mouse with adjustable DPI",
      19.99
    ),
    await createProducts(
      "Mechanical Keyboard",
      "RGB backlit mechanical keyboard with blue switches",
      79.99
    ),
    await createProducts(
      "USB-C Cable",
      "Durable nylon braided USB-C to USB-A cable, 1.5m",
      9.99
    ),
    await createProducts(
      "Bluetooth Speaker",
      "Portable Bluetooth speaker with deep bass",
      49.99
    ),
    await createProducts(
      "Laptop Stand",
      "Adjustable aluminum laptop stand for better ergonomics",
      29.99
    ),
    await createProducts(
      "External Hard Drive",
      "1TB USB 3.0 external hard drive",
      89.99
    ),
    await createProducts(
      "Monitor 24-inch",
      "Full HD LED monitor with HDMI and DisplayPort",
      129.99
    ),
    await createProducts(
      "Webcam 1080p",
      "HD webcam with built-in microphone",
      39.99
    ),
    await createProducts(
      "Desk Lamp",
      "LED desk lamp with touch controls and dimmer",
      24.99
    ),
    await createProducts(
      "Noise Cancelling Headphones",
      "Wireless over-ear headphones with ANC",
      149.99
    ),
  ];

  const order1 = await createOrders(new Date(), "First order", user1.id);
  const order2 = await createOrders(new Date(), "Second order", user2.id);

  for (let i = 0; i < 5; i++) {
    await createOrdersProducts(order1.id, products[i].id, 2);
  }

  for (let i = 5; i < 10; i++) {
    await createOrdersProducts(order2.id, products[i].id, 2);
  }
}
