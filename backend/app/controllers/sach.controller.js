const SachService = require("../services/sach.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.create = async (req, res, next) => {
    if (!req.body?.TenSach) {
        return next(new ApiError(400, "Tên sách không được để trống"));
    }
    try {
        const sachService = new SachService(MongoDB.client);
        const payload = { ...req.body };
        if (req.file) {
            payload.AnhBia = `http://localhost:3000/uploads/${req.file.filename}`;
        }
        const document = await sachService.create(payload);
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, error.message || "Lỗi khi thêm sách mới"));
    }
};

exports.findAll = async (req, res, next) => {
    let documents = [];
    try {
        const sachService = new SachService(MongoDB.client);
        const { search } = req.query;
        if (search) {
            documents = await sachService.findByNameOrAuthor(search);
        } else {
            documents = await sachService.find({});
        }
    } catch (error) {
        return next(new ApiError(500, "Lỗi khi lấy danh sách sách"));
    }
    return res.send(documents);
};

exports.findOne = async (req, res, next) => {
    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Không tìm thấy sách"));
        }
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, `Lỗi truy xuất sách id=${req.params.id}`));
    }
};

exports.update = async (req, res, next) => {
    if (Object.keys(req.body).length === 0 && !req.file) {
        return next(new ApiError(400, "Dữ liệu cập nhật không được để trống"));
    }
    try {
        const sachService = new SachService(MongoDB.client);
        const payload = { ...req.body };
        if (req.file) {
            payload.AnhBia = `http://localhost:3000/uploads/${req.file.filename}`;
        }
        const document = await sachService.update(req.params.id, payload);
        if (!document) {
            return next(new ApiError(404, "Không tìm thấy sách"));
        }
        return res.send({ message: "Cập nhật sách thành công!", data: document });
    } catch (error) {
        return next(new ApiError(500, `Lỗi cập nhật sách id=${req.params.id}`));
    }
};

exports.delete = async (req, res, next) => {
    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.delete(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Không tìm thấy sách"));
        }
        return res.send({ message: "Xóa sách thành công!" });
    } catch (error) {
        return next(new ApiError(500, `Không thể xóa sách id=${req.params.id}`));
    }
};

exports.deleteAll = async (_req, res, next) => {
    try {
        const sachService = new SachService(MongoDB.client);
        const deletedCount = await sachService.deleteAll();
        return res.send({ message: `Đã xóa ${deletedCount} quyển sách` });
    } catch (error) {
        return next(new ApiError(500, "Lỗi khi xóa tất cả sách"));
    }
};
