<template>
  <div class="row justify-content-center mt-3">
    <div class="col-md-6">
      <div class="card shadow border-0 rounded-3 overflow-hidden">
        <div class="card-header bg-success text-white text-center py-3">
          <h4 class="mb-0 fw-bold">Đăng Ký Độc Giả</h4>
        </div>
        <div class="card-body p-4">
          <form @submit.prevent="submitRegister">
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label">Mã độc giả</label>
                <input v-model="form.MaDocGia" type="text" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Số điện thoại</label>
                <input v-model="form.SoDienThoai" type="text" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Họ lót</label>
                <input v-model="form.HoLot" type="text" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Tên</label>
                <input v-model="form.Ten" type="text" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Ngày sinh</label>
                <input v-model="form.NgaySinh" type="date" class="form-control" required />
              </div>
              <div class="col-md-6">
                <label class="form-label">Giới tính</label>
                <select v-model="form.Phai" class="form-select">
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label">Địa chỉ</label>
                <input v-model="form.DiaChi" type="text" class="form-control" required />
              </div>
              <div class="col-12">
                <label class="form-label">Mật khẩu</label>
                <input v-model="form.MatKhau" type="password" class="form-control" required />
              </div>
            </div>

            <div v-if="errorMsg" class="alert alert-danger mt-3 py-2 small">{{ errorMsg }}</div>

            <button type="submit" class="btn btn-success w-100 mt-4 fw-semibold">Đăng Ký</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Swal from "sweetalert2";
import LibraryService from "@/services/library.service";

export default {
  data() {
    return {
      form: {
        MaDocGia: "",
        SoDienThoai: "",
        HoLot: "",
        Ten: "",
        NgaySinh: "",
        Phai: "Nam",
        DiaChi: "",
        MatKhau: "",
      },
      errorMsg: "",
    };
  },
  methods: {
    async submitRegister() {
      this.errorMsg = "";
      try {
        await LibraryService.register(this.form);
        await Swal.fire("Thành công!", "Đăng ký tài khoản thành công!", "success");
        this.$router.push("/login");
      } catch (err) {
        this.errorMsg = err.response?.data?.message || "Đăng ký thất bại!";
      }
    },
  },
};
</script>
