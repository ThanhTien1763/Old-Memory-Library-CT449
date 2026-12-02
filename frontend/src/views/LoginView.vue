<template>
  <div class="row justify-content-center mt-4">
    <div class="col-md-5">
      <div class="card shadow border-0 rounded-3 overflow-hidden">
        <div class="card-header bg-primary text-white text-center py-3">
          <h4 class="mb-0 fw-bold">Đăng Nhập</h4>
        </div>
        <div class="card-body p-4">
          <form @submit.prevent="submitLogin">
            <div class="d-flex justify-content-center gap-4 mb-3">
              <div class="form-check">
                <input class="form-check-input" type="radio" id="roleDocGia" value="docgia" v-model="form.role" />
                <label class="form-check-label" for="roleDocGia">Độc giả</label>
              </div>
              <div class="form-check">
                <input class="form-check-input" type="radio" id="roleAdmin" value="admin" v-model="form.role" />
                <label class="form-check-label" for="roleAdmin">Nhân viên</label>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Số điện thoại</label>
              <input v-model="form.SoDienThoai" type="text" class="form-control" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Mật khẩu</label>
              <input v-model="form.MatKhau" type="password" class="form-control" required />
            </div>

            <div v-if="errorMsg" class="alert alert-danger py-2 small">{{ errorMsg }}</div>

            <button type="submit" class="btn btn-primary w-100 fw-semibold">Đăng Nhập</button>

            <p class="text-center mt-3 mb-0 small">
              Chưa có tài khoản?
              <router-link to="/register" class="text-decoration-none">Đăng ký ngay</router-link>
            </p>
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
  emits: ["auth-success"],
  data() {
    return {
      form: {
        role: "docgia",
        SoDienThoai: "",
        MatKhau: "",
      },
      errorMsg: "",
    };
  },
  methods: {
    async submitLogin() {
      this.errorMsg = "";
      try {
        const res = await LibraryService.login(this.form);
        this.$emit("auth-success", { user: res.user, role: res.role });
      } catch (err) {
        this.errorMsg = err.response?.data?.message || "Đăng nhập thất bại!";
      }
    },
  },
  mounted() {
    if (this.$route.query.warn) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "warning",
        title: this.$route.query.warn,
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: true,
      });
    }
  },
};
</script>
