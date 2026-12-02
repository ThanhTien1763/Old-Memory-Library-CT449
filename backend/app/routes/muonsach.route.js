const express = require("express");
const muonsach = require("../controllers/muonsach.controller");

const router = express.Router();

router.route("/")
    .get(muonsach.findAll)
    .post(muonsach.create);

router.route("/:id/status")
    .put(muonsach.updateStatus);

module.exports = router;
