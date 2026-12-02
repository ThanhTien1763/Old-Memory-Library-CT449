const NhaXuatBanService = require("../services/nhaxuatban.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.create = async (req, res, next) => {
    if (!req.body?.MaNXB || !req.body?.TenNXB) {
        return next(new ApiError(400, "Mã NXB và Tên NXB không được trống"));
    }
    try {
        const nxbService = new NhaXuatBanService(MongoDB.client);
        const document = await nxbService.create(req.body);
        return res.send(document);
    } catch (error) {
        return next(new ApiError(400, error.message || "Lỗi khi thêm Nhà xuất bản"));
    }
};

exports.findAll = async (_req, res, next) => {
    try {
        const nxbService = new NhaXuatBanService(MongoDB.client);
        const documents = await nxbService.find({});
        return res.send(documents);
    } catch (error) {
        return next(new ApiError(500, "Lỗi khi lấy danh sách Nhà xuất bản"));
    }
};

exports.update = async (req, res, next) => {
    try {
        const nxbService = new NhaXuatBanService(MongoDB.client);
        const document = await nxbService.update(req.params.id, req.body);
        if (!document) return next(new ApiError(404, "Không tìm thấy NXB"));
        return res.send({ message: "Cập nhật thành công!", data: document });
    } catch (error) {
        return next(new ApiError(500, "Lỗi khi cập nhật NXB"));
    }
};

exports.delete = async (req, res, next) => {
    try {
        const nxbService = new NhaXuatBanService(MongoDB.client);
        const document = await nxbService.delete(req.params.id);
        if (!document) return next(new ApiError(404, "Không tìm thấy NXB"));
        return res.send({ message: "Xóa NXB thành công!" });
    } catch (error) {
        return next(new ApiError(400, error.message || "Không thể xóa NXB"));
    }
};
