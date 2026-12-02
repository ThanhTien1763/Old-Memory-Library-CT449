const express = require("express");
const auth = require("../controllers/auth.controller");

const router = express.Router();

router.post("/register", auth.registerDocGia);
router.post("/login", auth.login);
router.get("/docgia", auth.getAllDocGia);
router.put("/docgia/:id", auth.updateDocGia);

module.exports = router;
