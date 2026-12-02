<template>
  <div>
    <h4 class="fw-bold mb-3">
      <i class="fas fa-clipboard-check me-2"></i>Quản lý Mượn / Trả Sách
    </h4>

    <!-- 2 thẻ thống kê tổng quan (Hình 31) -->
    <div class="row g-3 mb-4">
      <div class="col-md-6">
        <div class="card bg-warning text-dark border-0 shadow-sm p-3">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <div class="small fw-bold">YÊU CẦU CHỜ DUYỆT</div>
              <div class="fs-2 fw-bold">{{ pendingCount }}</div>
            </div>
            <i class="fas fa-hourglass-half fa-2x opacity-50"></i>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card bg-primary text-white border-0 shadow-sm p-3">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <div class="small fw-bold">SÁCH ĐANG MƯỢN</div>
              <div class="fs-2 fw-bold">{{ borrowingCount }}</div>
            </div>
            <i class="fas fa-book-reader fa-2x opacity-50"></i>
          </div>
        </div>
      </div>
    </div>

    <!-- Bộ lọc thông tin phiếu mượn (Hình 35) -->
    <div class="input-group mb-3 shadow-sm">
      <span class="input-group-text bg-info text-dark">
        <i class="fas fa-filter"></i>
      </span>
      <select v-model="filterBy" class="form-select" style="max-width: 220px;">
        <option value="MaDocGia">Lọc theo Mã Độc Giả</option>
        <option value="MaSach">Lọc theo Mã Sách</option>
        <option value="NgayMuon">Lọc theo Ngày Mượn</option>
      </select>
      <input v-model="filterValue" type="text" class="form-control" placeholder="Nhập thông tin cần tìm..." />
      <button @click="filterValue = ''" class="btn btn-secondary">
        <i class="fas fa-times me-1"></i> Xóa
      </button>
    </div>

    <!-- Bảng danh sách phiếu mượn -->
    <div class="table-responsive bg-white rounded shadow-sm">
      <table class="table table-hover align-middle mb-0">
        <thead class="table-dark">
          <tr>
            <th>Mã Độc Giả</th>
            <th>Mã Sách</th>
            <th>Ngày Mượn</th>
            <th>Ngày Trả</th>
            <th>Trạng Thái</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filteredRecords" :key="item._id">
            <td>{{ item.MaDocGia }}</td>
            <td class="fw-bold">{{ item.MaSach }}</td>
            <td>{{ item.NgayMuon }}</td>
            <td>{{ item.NgayTra }}</td>
            <td>
              <span :class="badgeClass(item.TrangThai)">{{ item.TrangThai }}</span>
            </td>
            <td>
              <template v-if="item.TrangThai === 'Chờ duyệt'">
                <button @click="approveBorrow(item)" class="btn btn-primary btn-sm me-2">Duyệt Mượn</button>
                <button @click="rejectBorrow(item)" class="btn btn-danger btn-sm">Từ chối</button>
              </template>
              <template v-else-if="item.TrangThai === 'Đang mượn'">
                <button @click="confirmReturn(item)" class="btn btn-success btn-sm">Xác nhận Trả</button>
              </template>
              <template v-else>
                <span class="text-muted fst-italic">Hoàn tất</span>
              </template>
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
      records: [],
      filterBy: "MaDocGia",
      filterValue: "",
    };
  },
  computed: {
    pendingCount() {
      return this.records.filter((r) => r.TrangThai === "Chờ duyệt").length;
    },
    borrowingCount() {
      return this.records.filter((r) => r.TrangThai === "Đang mượn").length;
    },
    filteredRecords() {
      if (!this.filterValue.trim()) return this.records;
      const q = this.filterValue.toLowerCase();
      return this.records.filter((r) => (r[this.filterBy] || "").toLowerCase().includes(q));
    },
  },
  methods: {
    async loadRecords() {
      this.records = await LibraryService.getAllMuonSach();
    },
    badgeClass(status) {
      if (status === "Đã trả") return "badge bg-success";
      if (status === "Đang mượn") return "badge bg-primary";
      if (status === "Chờ duyệt") return "badge bg-warning text-dark";
      return "badge bg-danger";
    },
    async approveBorrow(item) {
      try {
        const res = await LibraryService.updateMuonStatus(item._id, "Đang mượn");
        Swal.fire({ toast: true, position: "top-end", icon: "success", title: res.message, showConfirmButton: false, timer: 2500 });
        await this.loadRecords();
      } catch (err) {
        Swal.fire("Lỗi", err.response?.data?.message, "error");
      }
    },
    async rejectBorrow(item) {
      const confirm = await Swal.fire({
        icon: "warning",
        title: "Xác nhận từ chối",
        text: "Bạn sẽ từ chối yêu cầu mượn sách này",
        showCancelButton: true,
        confirmButtonText: "Đồng ý",
        cancelButtonText: "Hủy",
        confirmButtonColor: "#dc3545",
      });
      if (confirm.isConfirmed) {
        await LibraryService.updateMuonStatus(item._id, "Đã từ chối");
        await this.loadRecords();
      }
    },
    async confirmReturn(item) {
      const res = await LibraryService.updateMuonStatus(item._id, "Đã trả");
      Swal.fire({ toast: true, position: "top-end", icon: "success", title: res.message, showConfirmButton: false, timer: 2500 });
      await this.loadRecords();
    },
  },
  mounted() {
    this.loadRecords();
  },
};
</script>
