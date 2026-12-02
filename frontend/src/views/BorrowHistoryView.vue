<template>
  <div>
    <h4 class="fw-bold mb-3">
      <i class="fas fa-history me-2"></i>Lịch sử mượn sách của bạn
    </h4>

    <div class="table-responsive bg-white rounded shadow-sm">
      <table class="table table-bordered table-hover align-middle text-center mb-0">
        <thead class="table-info">
          <tr>
            <th>Mã Sách</th>
            <th>Ngày Mượn</th>
            <th>Ngày Trả</th>
            <th>Trạng Thái</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in records" :key="item._id">
            <td class="fw-bold">{{ item.MaSach }}</td>
            <td>{{ item.NgayMuon }}</td>
            <td>{{ item.NgayTra }}</td>
            <td>
              <span :class="badgeClass(item.TrangThai)">{{ item.TrangThai }}</span>
            </td>
            <td>
              <button
                v-if="item.TrangThai === 'Chờ duyệt'"
                @click="cancelRequest(item)"
                class="btn btn-outline-danger btn-sm"
              >
                <i class="fas fa-times-circle me-1"></i> Hủy yêu cầu
              </button>
              <span v-else class="text-muted">---</span>
            </td>
          </tr>
          <tr v-if="records.length === 0">
            <td colspan="5" class="text-muted py-4">Bạn chưa có giao dịch mượn sách nào.</td>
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
  props: {
    user: Object,
  },
  data() {
    return {
      records: [],
    };
  },
  methods: {
    async loadHistory() {
      if (!this.user) return;
      this.records = await LibraryService.getAllMuonSach(this.user.MaDocGia);
    },
    badgeClass(status) {
      if (status === "Đã trả") return "badge bg-success";
      if (status === "Đang mượn") return "badge bg-primary";
      if (status === "Chờ duyệt") return "badge bg-warning text-dark";
      return "badge bg-danger";
    },
    async cancelRequest(item) {
      const res = await Swal.fire({
        icon: "warning",
        title: "Xác nhận Hủy?",
        text: "Bạn có chắc chắn muốn hủy yêu cầu mượn cuốn sách này?",
        showCancelButton: true,
        confirmButtonText: "Đồng ý, Hủy!",
        cancelButtonText: "Đóng",
        confirmButtonColor: "#dc3545",
      });
      if (res.isConfirmed) {
        await LibraryService.updateMuonStatus(item._id, "Đã hủy");
        this.loadHistory();
      }
    },
  },
  mounted() {
    this.loadHistory();
    if (this.$route.query.toast) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: this.$route.query.toast,
        showConfirmButton: false,
        timer: 3000,
      });
    }
  },
};
</script>
