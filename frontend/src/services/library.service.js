import createApiClient from "./api.service";
import axios from "axios";

class LibraryService {
    constructor() {
        this.sachApi = createApiClient("/api/sach");
        this.nxbApi = createApiClient("/api/nhaxuatban");
        this.authApi = createApiClient("/api/auth");
        this.muonApi = createApiClient("/api/muonsach");
    }

    // Sách
    async getAllSach(search = "") {
        const url = search ? `/?search=${encodeURIComponent(search)}` : "/";
        return (await this.sachApi.get(url)).data;
    }
    async createSach(formData) {
        return (await axios.post("/api/sach", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        })).data;
    }
    async updateSach(id, formData) {
        return (await axios.put(`/api/sach/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        })).data;
    }
    async deleteSach(id) {
        return (await this.sachApi.delete(`/${id}`)).data;
    }
    async deleteAllSach() {
        return (await this.sachApi.delete("/")).data;
    }

    // Nhà xuất bản
    async getAllNXB() {
        return (await this.nxbApi.get("/")).data;
    }
    async createNXB(data) {
        return (await this.nxbApi.post("/", data)).data;
    }
    async updateNXB(id, data) {
        return (await this.nxbApi.put(`/${id}`, data)).data;
    }
    async deleteNXB(id) {
        return (await this.nxbApi.delete(`/${id}`)).data;
    }

    // Auth & Độc giả
    async login(payload) {
        return (await this.authApi.post("/login", payload)).data;
    }
    async register(payload) {
        return (await this.authApi.post("/register", payload)).data;
    }
    async getAllDocGia() {
        return (await this.authApi.get("/docgia")).data;
    }
    async updateDocGia(id, payload) {
        return (await this.authApi.put(`/docgia/${id}`, payload)).data;
    }

    // Theo dõi mượn sách
    async createMuonSach(payload) {
        return (await this.muonApi.post("/", payload)).data;
    }
    async getAllMuonSach(maDocGia = "") {
        const url = maDocGia ? `/?maDocGia=${encodeURIComponent(maDocGia)}` : "/";
        return (await this.muonApi.get(url)).data;
    }
    async updateMuonStatus(id, TrangThai) {
        return (await this.muonApi.put(`/${id}/status`, { TrangThai })).data;
    }
}

export default new LibraryService();
