const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controle");
router.get("/showall", userController.showall);
router.get("/showbyid/:id", userController.showbyId);
router.post("/create", userController.create);
router.put("/update/:id", userController.update);
router.delete("/delete/:id", userController.delete);

module.exports = router;