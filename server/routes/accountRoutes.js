// server/routes/accountRoutes.js
const express = require("express");
const multer  = require("multer");
const upload  = multer({ dest: "uploads/" });

const { protect } = require("../middleware/auth");
const ctrl        = require("../controllers/accountController"); // you already have this

const router = express.Router();

router.use(protect);                 // every endpoint below needs JWT

router.get("/",  ctrl.getMe);        // GET  /api/account
router.put("/",  upload.single("photo"), ctrl.updateMe);  // PUT /api/account

module.exports = router;
