// server/routes/userRoutes.js
const express = require("express");
const router  = express.Router();          // ✅ real Express router

const { protect } = require("../middleware/auth");
const authorize   = require("../middleware/authorize");
const ctrl        = require("../controllers/userController");

// global guards
router.use(protect);                       // JWT check
router.use(authorize("admin"));            // admin-only beyond this point

router
  .route("/")
  .get(ctrl.getUsers)
  .post(ctrl.createUser);

router
  .route("/:id")
  .put(ctrl.updateUser)
  .delete(ctrl.deleteUser);

module.exports = router;
