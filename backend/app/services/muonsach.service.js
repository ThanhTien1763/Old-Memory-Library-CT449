const { ObjectId } = require("mongodb");

class MuonSachService {
    constructor(client) {
        this.MuonSach = client.db().collection("THEODOIMUONSACH");
        this.Sach = client.db().collection("SACH");
    }

    async createRequest(payload) {
        const sach = await this.Sach.findOne({ MaSach: payload.MaSach });
        if (!sach || sach.SoQuyen <= 0) {
            throw new Error("Sách đã hết trong kho, không thể mượn!");
        }
        const today = new Date().toISOString().split("T")[0];
        const record = {
            MaDocGia: payload.MaDocGia,
            MaSach: payload.MaSach,
            NgayMuon: payload.NgayMuon || today,
            NgayTra: "Chưa trả",
            TrangThai: "Chờ duyệt",
        };
        const result = await this.MuonSach.insertOne(record);
        return { _id: result.insertedId, ...record };
    }

    async findAll(filter = {}) {
        const cursor = await this.MuonSach.find(filter).sort({ _id: -1 });
        return await cursor.toArray();
    }

    async findByDocGia(maDocGia) {
        return await this.findAll({ MaDocGia: maDocGia });
    }

    async updateStatus(id, newStatus) {
        const filter = { _id: new ObjectId(id) };
        const record = await this.MuonSach.findOne(filter);
        if (!record) {
            throw new Error("Không tìm thấy phiếu mượn!");
        }

        const updateFields = { TrangThai: newStatus };

        // Khi Admin duyệt mượn -> giảm số quyển trong kho
        if (record.TrangThai === "Chờ duyệt" && newStatus === "Đang mượn") {
            const sach = await this.Sach.findOne({ MaSach: record.MaSach });
            if (!sach || sach.SoQuyen <= 0) {
                throw new Error("Sách trong kho đã hết!");
            }
            await this.Sach.updateOne(
                { MaSach: record.MaSach },
                { $inc: { SoQuyen: -1 } }
            );
        }

        // Khi Admin xác nhận trả -> ghi nhận Ngày trả là hôm nay & cộng lại số quyển
        if (record.TrangThai === "Đang mượn" && newStatus === "Đã trả") {
            const today = new Date().toISOString().split("T")[0];
            updateFields.NgayTra = today;
            await this.Sach.updateOne(
                { MaSach: record.MaSach },
                { $inc: { SoQuyen: 1 } }
            );
        }

        const result = await this.MuonSach.findOneAndUpdate(
            filter,
            { $set: updateFields },
            { returnDocument: "after" }
        );
        return result;
    }
}

module.exports = MuonSachService;
