const mongoose = require("mongoose");

const shelfProductSchema = new mongoose.Schema(
  {
    shelf: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shelf",
      required: true,
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ShelfProduct", shelfProductSchema);
