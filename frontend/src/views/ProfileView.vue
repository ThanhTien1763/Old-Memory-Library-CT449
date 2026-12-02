<template>
  <div class="row justify-content-center mt-2">
    <div class="col-md-6">
      <div class="card shadow border-0 rounded-3 overflow-hidden">
        <div class="card-header bg-info text-white text-center py-3">
          <h4 class="mb-0 fw-bold">
            <i class="fas fa-user-edit me-2"></i>Thông Tin Cá Nhân
          </h4>
        </div>
        <div class="card-body p-4">
          <form @submit.prevent="updateProfile" v-if="form">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label small fw-bold text-muted">MÃ ĐỘC GIẢ</label>
                <input v-model="form.MaDocGia" type="text" class="form-control bg-light" readonly />
              </div>
              <div class="col-md-6">
                <label class="form-label small fw-bold text-muted">SỐ ĐIỆN THOẠI</label>
                <input v-model="form.SoDienThoai" type="text" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label small fw-bold text-muted">HỌ LÓT</label>
                <input v-model="form.HoLot" type="text" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label small fw-bold text-muted">TÊN</label>
                <input v-model="form.Ten" type="text" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label small fw-bold text-muted">NGÀY SINH</label>
                <input v-model="form.NgaySinh" type="date" class="form-control" />
              </div>
              <div class="col-md-6">
                <label class="form-label small fw-bold text-muted">GIỚI TÍNH</label>
                <select v-model="form.Phai" class="form-select">
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label small fw-bold text-muted">ĐỊA CHỈ</label>
                <input v-model="form.DiaChi" type="text" class="form-control" />
              </div>
              <div class="col-12">
                <label class="form-label small fw-bold text-muted">MẬT KHẨU MỚI (Để trống nếu không đổi)</label>
                <input v-model="form.MatKhau" type="password" class="form-control" placeholder="******" />
              </div>
            </div>

            <button type="submit" class="btn btn-info text-white w-100 mt-4 fw-bold">
              CẬP NHẬT THÔNG TIN
            </button>

            <p v-if="successMsg" class="text-success text-center fw-bold mt-3 mb-0">
              {{ successMsg }}
            </p>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import LibraryService from "@/services/library.service";

export default {
  props: {
    user: Object,
  },
  emits: ["user-updated"],
  data() {
    return {
      form: this.user ? { ...this.user, MatKhau: "" } : null,
      successMsg: "",
    };
  },
  methods: {
    async updateProfile() {
      const res = await LibraryService.updateDocGia(this.user._id, this.form);
      this.successMsg = res.message;
      this.$emit("user-updated", res.user);
    },
  },
};
</script>
