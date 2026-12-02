const { ObjectId } = require("mongodb");

class DocGiaService {
    constructor(client) {
        this.DocGia = client.db().collection("DOCGIA");
    }

    extractDocGiaData(payload) {
        const docgia = {
            MaDocGia: payload.MaDocGia,
            HoLot: payload.HoLot,
            Ten: payload.Ten,
            NgaySinh: payload.NgaySinh,
            Phai: payload.Phai || "Nam",
            DiaChi: payload.DiaChi,
            SoDienThoai: payload.SoDienThoai,
            MatKhau: payload.MatKhau,
        };
        Object.keys(docgia).forEach(
            (key) => (docgia[key] === undefined || docgia[key] === "") && delete docgia[key]
        );
        return docgia;
    }

    async register(payload) {
        const docgia = this.extractDocGiaData(payload);
        const existingPhone = await this.DocGia.findOne({ SoDienThoai: docgia.SoDienThoai });
        if (existingPhone) {
            throw new Error("Số điện thoại đã được đăng ký!");
        }
        const existingCode = await this.DocGia.findOne({ MaDocGia: docgia.MaDocGia });
        if (existingCode) {
            throw new Error("Mã độc giả đã tồn tại!");
        }
        const result = await this.DocGia.insertOne(docgia);
        const { MatKhau, ...safeData } = docgia;
        return { _id: result.insertedId, ...safeData };
    }

    async login(SoDienThoai, MatKhau) {
        const user = await this.DocGia.findOne({ SoDienThoai, MatKhau });
        if (!user) return null;
        const { MatKhau: _, ...safeUser } = user;
        return safeUser;
    }

    async find(filter) {
        const cursor = await this.DocGia.find(filter, { projection: { MatKhau: 0 } });
        return await cursor.toArray();
    }

    async findById(id) {
        const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { MaDocGia: id };
        return await this.DocGia.findOne(filter, { projection: { MatKhau: 0 } });
    }

    async update(id, payload) {
        const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { MaDocGia: id };
        const update = this.extractDocGiaData(payload);
        const result = await this.DocGia.findOneAndUpdate(
            filter,
            { $set: update },
            { returnDocument: "after", projection: { MatKhau: 0 } }
        );
        return result;
    }

    async delete(id) {
        const filter = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { MaDocGia: id };
        return await this.DocGia.findOneAndDelete(filter);
    }
}

module.exports = DocGiaService;
