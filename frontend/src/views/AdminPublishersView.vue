<template>
  <div>
    <h4 class="fw-bold mb-3">
      Quản lý Nhà Xuất Bản <span class="badge bg-warning text-dark fs-6">Tổng: {{ publishers.length }}</span>
    </h4>

    <!-- Form Thêm / Sửa Nhà Xuất Bản -->
    <div class="card shadow-sm border-0 p-3 mb-4">
      <label class="form-label fw-semibold">
        {{ editingId ? 'Cập nhật Nhà Xuất Bản' : 'Thêm Nhà Xuất Bản mới' }}
      </label>
      <form @submit.prevent="saveNXB" class="row g-2">
        <div class="col-md-3">
          <input v-model="form.MaNXB" type="text" class="form-control" placeholder="Mã NXB" :readonly="!!editingId" required />
        </div>
        <div class="col-md-4">
          <input v-model="form.TenNXB" type="text" class="form-control" placeholder="Tên Nhà Xuất Bản" required />
        </div>
        <div class="col-md-3">
          <input v-model="form.DiaChi" type="text" class="form-control" placeholder="Địa chỉ" required />
        </div>
        <div class="col-md-2 d-flex gap-1">
          <button type="submit" class="btn btn-success w-100">
            <i class="fas fa-plus me-1"></i> {{ editingId ? 'Lưu' : 'Thêm' }}
          </button>
          <button v-if="editingId" type="button" @click="cancelEdit" class="btn btn-secondary">Hủy</button>
        </div>
      </form>
    </div>

    <!-- Bảng danh sách NXB -->
    <div class="table-responsive bg-white rounded shadow-sm">
      <table class="table table-hover align-middle mb-0">
        <thead class="table-dark">
          <tr>
            <th>Mã NXB</th>
            <th>Tên NXB</th>
            <th>Địa chỉ</th>
            <th class="text-center">Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="n in publishers" :key="n._id">
            <td class="fw-bold">{{ n.MaNXB }}</td>
            <td>{{ n.TenNXB }}</td>
            <td>{{ n.DiaChi }}</td>
            <td class="text-center">
              <button @click="startEdit(n)" class="btn btn-warning btn-sm me-2">
                <i class="fas fa-edit"></i>
              </button>
              <button @click="removeNXB(n)" class="btn btn-danger btn-sm">
                <i class="fas fa-trash"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import Swal from "sweetalert2";
import LibraryService from "@/services/library.service";

export default {
  data() {
    return {
      publishers: [],
      form: { MaNXB: "", TenNXB: "", DiaChi: "" },
      editingId: null,
    };
  },
  methods: {
    async loadNXB() {
      this.publishers = await LibraryService.getAllNXB();
    },
    startEdit(item) {
      this.editingId = item._id;
      this.form = { MaNXB: item.MaNXB, TenNXB: item.TenNXB, DiaChi: item.DiaChi };
    },
    cancelEdit() {
      this.editingId = null;
      this.form = { MaNXB: "", TenNXB: "", DiaChi: "" };
    },
    async saveNXB() {
      try {
        if (this.editingId) {
          await LibraryService.updateNXB(this.editingId, this.form);
          Swal.fire({ toast: true, position: "top-end", icon: "success", title: "Cập nhật thành công!", showConfirmButton: false, timer: 2500 });
        } else {
          await LibraryService.createNXB(this.form);
          Swal.fire({ toast: true, position: "top-end", icon: "success", title: "Thêm NXB thành công!", showConfirmButton: false, timer: 2500 });
        }
        this.cancelEdit();
        await this.loadNXB();
      } catch (err) {
        Swal.fire("Lỗi", err.response?.data?.message || "Thao tác thất bại", "error");
      }
    },
    async removeNXB(item) {
      const confirm = await Swal.fire({
        icon: "warning",
        title: "Xác nhận xóa",
        text: "Bạn không thể hoàn tác thao tác này!",
        showCancelButton: true,
        confirmButtonText: "Đồng ý",
        cancelButtonText: "Hủy",
        confirmButtonColor: "#dc3545",
      });
      if (confirm.isConfirmed) {
        try {
          await LibraryService.deleteNXB(item._id);
          await this.loadNXB();
        } catch (err) {
          Swal.fire("Không thể xóa", err.response?.data?.message, "error");
        }
      }
    },
  },
  mounted() {
    this.loadNXB();
  },
};
</script>
