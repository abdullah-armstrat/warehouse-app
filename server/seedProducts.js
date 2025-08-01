require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const seed = async () => {
  await connectDB();

  const demo = [
    { sku: "SKU001", name: "Super Mario Bros." },
    { sku: "SKU002", name: "Legend of Zelda" },
    { sku: "SKU003", name: "Donkey Kong Country" },
    { sku: "SKU004", name: "Pokémon Red" },
    { sku: "SKU005", name: "Metroid Prime" },
  ];

  await Product.deleteMany();        // wipe previous demo items
  await Product.insertMany(demo);
  console.log("✅ Dummy products seeded");
  process.exit();
};

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
