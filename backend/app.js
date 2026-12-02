const express = require("express");
const cors = require("cors");
const path = require("path");
const ApiError = require("./app/api-error");

const sachRouter = require("./app/routes/sach.route");
const nxbRouter = require("./app/routes/nhaxuatban.route");
const authRouter = require("./app/routes/auth.route");
const muonsachRouter = require("./app/routes/muonsach.route");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (_req, res) => {
    res.json({ message: "Chào mừng đến với API Hệ thống Old Memory Library (CT449)!" });
});

app.use("/api/sach", sachRouter);
app.use("/api/nhaxuatban", nxbRouter);
app.use("/api/auth", authRouter);
app.use("/api/muonsach", muonsachRouter);

app.use((_req, _res, next) => {
    return next(new ApiError(404, "Resource not found"));
});

app.use((err, _req, res, _next) => {
    return res.status(err.statusCode || 500).json({
        message: err.message || "Internal Server Error",
    });
});

module.exports = app;
