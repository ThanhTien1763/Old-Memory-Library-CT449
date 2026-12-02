const DocGiaService = require("../services/docgia.service");
const AdminService = require("../services/admin.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.registerDocGia = async (req, res, next) => {
    if (!req.body?.MaDocGia || !req.body?.SoDienThoai || !req.body?.MatKhau) {
        return next(new ApiError(400, "Vui lòng nhập đầy đủ Mã độc giả, Số điện thoại và Mật khẩu"));
    }
    try {
        const docgiaService = new DocGiaService(MongoDB.client);
        const user = await docgiaService.register(req.body);
        return res.send({ message: "Đăng ký tài khoản thành công!", user });
    } catch (error) {
        return next(new ApiError(400, error.message));
    }
};

exports.login = async (req, res, next) => {
    const { SoDienThoai, MatKhau, role } = req.body;
    if (!SoDienThoai || !MatKhau) {
        return next(new ApiError(400, "Vui lòng nhập Số điện thoại và Mật khẩu"));
    }
    try {
        if (role === "admin") {
            const adminService = new AdminService(MongoDB.client);
            const admin = await adminService.login(SoDienThoai, MatKhau);
            if (!admin) {
                return next(new ApiError(401, "Sai số điện thoại hoặc mật khẩu Nhân viên!"));
            }
            return res.send({ role: "admin", user: admin });
        } else {
            const docgiaService = new DocGiaService(MongoDB.client);
            const docgia = await docgiaService.login(SoDienThoai, MatKhau);
            if (!docgia) {
                return next(new ApiError(401, "Sai số điện thoại hoặc mật khẩu Độc giả!"));
            }
            return res.send({ role: "docgia", user: docgia });
        }
    } catch (error) {
        return next(new ApiError(500, "Lỗi đăng nhập hệ thống"));
    }
};

exports.getAllDocGia = async (_req, res, next) => {
    try {
        const docgiaService = new DocGiaService(MongoDB.client);
        const list = await docgiaService.find({});
        return res.send(list);
    } catch (error) {
        return next(new ApiError(500, "Lỗi lấy danh sách độc giả"));
    }
};

exports.updateDocGia = async (req, res, next) => {
    try {
        const docgiaService = new DocGiaService(MongoDB.client);
        const updated = await docgiaService.update(req.params.id, req.body);
        if (!updated) return next(new ApiError(404, "Không tìm thấy độc giả"));
        return res.send({ message: "Cập nhật thông tin thành công!", user: updated });
    } catch (error) {
        return next(new ApiError(500, "Lỗi cập nhật thông tin độc giả"));
    }
};
