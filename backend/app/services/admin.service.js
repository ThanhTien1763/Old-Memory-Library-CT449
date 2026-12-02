class AdminService {
    constructor(client) {
        this.Admin = client.db().collection("ADMIN");
    }

    async login(SoDienThoai, MatKhau) {
        const admin = await this.Admin.findOne({ SoDienThoai, MatKhau });
        if (!admin) return null;
        const { MatKhau: _, ...safeAdmin } = admin;
        return safeAdmin;
    }
}

module.exports = AdminService;
