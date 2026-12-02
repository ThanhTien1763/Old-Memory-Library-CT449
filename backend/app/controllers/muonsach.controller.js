const MuonSachService = require("../services/muonsach.service");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.create = async (req, res, next) => {
    if (!req.body?.MaDocGia || !req.body?.MaSach) {
        return next(new ApiError(400, "Thiếu thông tin Mã độc giả hoặc Mã sách"));
    }
    try {
        const muonService = new MuonSachService(MongoDB.client);
        const record = await muonService.createRequest(req.body);
        return res.send({
            message: "Gửi yêu cầu mượn sách thành công! Đang chờ duyệt.",
            data: record,
        });
    } catch (error) {
        return next(new ApiError(400, error.message));
    }
};

exports.findAll = async (req, res, next) => {
    try {
        const muonService = new MuonSachService(MongoDB.client);
        const { maDocGia } = req.query;
        const list = maDocGia
            ? await muonService.findByDocGia(maDocGia)
            : await muonService.findAll({});
        return res.send(list);
    } catch (error) {
        return next(new ApiError(500, "Lỗi lấy danh sách phiếu mượn"));
    }
};

exports.updateStatus = async (req, res, next) => {
    const { TrangThai } = req.body;
    if (!TrangThai) {
        return next(new ApiError(400, "Thiếu trạng thái cập nhật"));
    }
    try {
        const muonService = new MuonSachService(MongoDB.client);
        const updated = await muonService.updateStatus(req.params.id, TrangThai);
        return res.send({
            message: `Đã cập nhật: ${TrangThai}`,
            data: updated,
        });
    } catch (error) {
        return next(new ApiError(400, error.message));
    }
};
