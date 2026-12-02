const { ObjectId } = require("mongodb");

class NhaXuatBanService {
    constructor(client) {
        this.NXB = client.db().collection("NHAXUATBAN");
        this.Sach = client.db().collection("SACH");
    }

    extractNXBData(payload) {
        const nxb = {
            MaNXB: payload.MaNXB,
            TenNXB: payload.TenNXB,
            DiaChi: payload.DiaChi,
        };
        Object.keys(nxb).forEach(
            (key) => nxb[key] === undefined && delete nxb[key]
        );
        return nxb;
    }

    async create(payload) {
        const nxb = this.extractNXBData(payload);
        const existing = await this.NXB.findOne({ MaNXB: nxb.MaNXB });
        if (existing) {
            throw new Error("Mã NXB có thể đã tồn tại!");
        }
        const result = await this.NXB.insertOne(nxb);
        return { _id: result.insertedId, ...nxb };
    }

    async find(filter) {
        const cursor = await this.NXB.find(filter);
        return await cursor.toArray();
    }

    async findById(id) {
        if (ObjectId.isValid(id)) {
            return await this.NXB.findOne({ _id: new ObjectId(id) });
        }
        return await this.NXB.findOne({ MaNXB: id });
    }

    async update(id, payload) {
        const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { MaNXB: id };
        const update = this.extractNXBData(payload);
        const result = await this.NXB.findOneAndUpdate(
            filter,
            { $set: update },
            { returnDocument: "after" }
        );
        return result;
    }

    async delete(id) {
        const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { MaNXB: id };
        const target = await this.NXB.findOne(filter);
        if (target) {
            const linkedBooks = await this.Sach.countDocuments({ MaNXB: target.MaNXB });
            if (linkedBooks > 0) {
                throw new Error("Không thể xóa Nhà xuất bản đang có sách liên kết trong kho!");
            }
        }
        return await this.NXB.findOneAndDelete(filter);
    }
}

module.exports = NhaXuatBanService;
