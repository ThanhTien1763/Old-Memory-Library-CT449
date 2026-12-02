const { ObjectId } = require("mongodb");

class SachService {
    constructor(client) {
        this.Sach = client.db().collection("SACH");
    }

    extractSachData(payload) {
        const sach = {
            MaSach: payload.MaSach,
            TenSach: payload.TenSach,
            DonGia: Number(payload.DonGia) || 0,
            SoQuyen: Number(payload.SoQuyen) || 0,
            NamXuatBan: Number(payload.NamXuatBan) || 2025,
            MaNXB: payload.MaNXB,
            NguonGocTacGia: payload.NguonGocTacGia,
            TheLoai: payload.TheLoai || "Văn học - Tiểu thuyết",
            SoTrang: Number(payload.SoTrang) || 200,
            MoTa: payload.MoTa || "",
            AnhBia: payload.AnhBia || "",
        };
        Object.keys(sach).forEach(
            (key) => sach[key] === undefined && delete sach[key]
        );
        return sach;
    }

    async create(payload) {
        const sach = this.extractSachData(payload);
        if (!sach.MaSach) {
            sach.MaSach = "MS" + Math.floor(100000 + Math.random() * 900000);
        }
        const existing = await this.Sach.findOne({ MaSach: sach.MaSach });
        if (existing) {
            throw new Error("Mã sách đã tồn tại!");
        }
        const result = await this.Sach.insertOne(sach);
        return { _id: result.insertedId, ...sach };
    }

    async find(filter) {
        const cursor = await this.Sach.find(filter);
        return await cursor.toArray();
    }

    async findByNameOrAuthor(query) {
        return await this.find({
            $or: [
                { TenSach: { $regex: new RegExp(query), $options: "i" } },
                { NguonGocTacGia: { $regex: new RegExp(query), $options: "i" } },
                { MaSach: { $regex: new RegExp(query), $options: "i" } },
            ],
        });
    }

    async findById(id) {
        if (ObjectId.isValid(id)) {
            return await this.Sach.findOne({ _id: new ObjectId(id) });
        }
        return await this.Sach.findOne({ MaSach: id });
    }

    async update(id, payload) {
        const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { MaSach: id };
        const update = this.extractSachData(payload);
        if (!update.AnhBia) delete update.AnhBia;
        const result = await this.Sach.findOneAndUpdate(
            filter,
            { $set: update },
            { returnDocument: "after" }
        );
        return result;
    }

    async delete(id) {
        const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { MaSach: id };
        const result = await this.Sach.findOneAndDelete(filter);
        return result;
    }

    async deleteAll() {
        const result = await this.Sach.deleteMany({});
        return result.deletedCount;
    }
}

module.exports = SachService;
