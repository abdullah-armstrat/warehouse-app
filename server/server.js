// server/server.js
require("dotenv").config();
const express   = require("express");
const cors      = require("cors");
const connectDB = require("./config/db");

/* ── route modules ─────────────────────────────────────────── */
const authRoutes        = require("./routes/authRoutes");
const shelvesPublic     = require("./routes/shelvesPublicRoutes");
const warehouseRoutes   = require("./routes/warehouseRoutes");
const shelfRoutes       = require("./routes/shelfRoutes");
const productRoutes     = require("./routes/productRoutes");
const shelfProductRoutes= require("./routes/shelfProductRoutes");
const inventoryRoutes   = require("./routes/inventoryRoutes");
const userRoutes        = require("./routes/userRoutes");
const accountRoutes     = require("./routes/accountRoutes");   // self-profile

/* ── middleware ────────────────────────────────────────────── */
const { protect }  = require("./middleware/auth");   // ✅ destructure!
const notFound     = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

/* ── global middleware ─────────────────────────────────────── */
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));      // serve profile photos

/* ── PUBLIC routes (no JWT) ───────────────────────────────── */
app.use("/api/auth",    authRoutes);     // login / signup
app.use("/api/shelves", shelvesPublic);  // public shelf lookup

/* ── PROTECT everything after this line ───────────────────── */
app.use("/api", protect);                // attach req.user or 401

/* ── authenticated routes ─────────────────────────────────── */
app.use("/api/users",          userRoutes);        // admin CRUD
app.use("/api/account",        accountRoutes);     // self profile
app.use("/api/warehouses",     warehouseRoutes);
app.use("/api/warehouses/:wid/shelves", shelfRoutes);
app.use("/api/products",       productRoutes);
app.use("/api/shelves/:sid/products", shelfProductRoutes);
app.use("/api/inventory",      inventoryRoutes);

/* ── fallback & errors ─────────────────────────────────────── */
app.use(notFound);
app.use(errorHandler);

/* ── start server ──────────────────────────────────────────── */
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () =>
    console.log(`🚚  Server running on http://localhost:${PORT}`)
  );
});