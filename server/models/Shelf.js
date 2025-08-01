const mongoose = require("mongoose");

const shelfSchema = new mongoose.Schema(
  {
    warehouse: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Warehouse",
      required: true,
    },
    label: { type: String, required: true },
    qrCodeData: String, // will hold the encoded shelf ID or URL
  },
  { timestamps: true }
);

module.exports = mongoose.model("Shelf", shelfSchema);
