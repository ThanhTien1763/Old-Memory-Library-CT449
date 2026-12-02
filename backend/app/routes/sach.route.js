const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const sach = require("../controllers/sach.controller");

const uploadDir = path.join(__dirname, "../../uploads");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});
const upload = multer({ storage });

const router = express.Router();

router.route("/")
    .get(sach.findAll)
    .post(upload.single("AnhBiaFile"), sach.create)
    .delete(sach.deleteAll);

router.route("/:id")
    .get(sach.findOne)
    .put(upload.single("AnhBiaFile"), sach.update)
    .delete(sach.delete);

module.exports = router;