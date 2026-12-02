<template>
  <div>
    <div class="input-group mb-4 shadow-sm" style="max-width: 720px;">
      <input v-model="search" type="text" class="form-control" placeholder="Nhập thông tin cần tìm..." />
      <button class="btn btn-outline-secondary">
        <i class="fas fa-search me-1"></i> Tìm kiếm
      </button>
    </div>

    <div class="row g-4">
      <div class="col-md-5">
        <h4 class="fw-bold mb-3">
          Danh sách Độc giả <span class="badge bg-info text-dark fs-6">Tổng: {{ filteredReaders.length }}</span>
        </h4>
        <ul class="list-group shadow-sm mb-3">
          <li
            v-for="r in filteredReaders"
            :key="r._id"
            @click="activeReader = r"
            class="list-group-item d-flex justify-content-between align-items-center"
            :class="{ active: activeReader && activeReader._id === r._id }"
            style="cursor: pointer;"
          >
            <span>{{ r.HoLot }} {{ r.Ten }}</span>
            <span class="badge bg-secondary">{{ r.SoDienThoai }}</span>
          </li>
        </ul>
        <button @click="loadReaders" class="btn btn-primary btn-sm">
          <i class="fas fa-redo me-1"></i> Làm mới
        </button>
      </div>

      <div class="col-md-7" v-if="activeReader">
        <h4 class="fw-bold mb-3">Chi tiết Độc giả</h4>
        <div class="card shadow-sm border-0 p-3">
          <p class="mb-2"><strong>Mã độc giả:</strong> {{ activeReader.MaDocGia }}</p>
          <p class="mb-2"><strong>Họ và tên:</strong> {{ activeReader.HoLot }} {{ activeReader.Ten }}</p>
          <p class="mb-2"><strong>Ngày sinh:</strong> {{ activeReader.NgaySinh }}</p>
          <p class="mb-2"><strong>Giới tính:</strong> {{ activeReader.Phai }}</p>
          <p class="mb-2"><strong>Điện thoại:</strong> {{ activeReader.SoDienThoai }}</p>
          <p class="mb-0"><strong>Địa chỉ:</strong> {{ activeReader.DiaChi }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import LibraryService from "@/services/library.service";

export default {
  data() {
    return {
      readers: [],
      search: "",
      activeReader: null,
    };
  },
  computed: {
    filteredReaders() {
      if (!this.search.trim()) return this.readers;
      const q = this.search.toLowerCase();
      return this.readers.filter(
        (r) =>
          `${r.HoLot} ${r.Ten}`.toLowerCase().includes(q) ||
          r.MaDocGia.toLowerCase().includes(q) ||
          r.SoDienThoai.includes(q)
      );
    },
  },
  methods: {
    async loadReaders() {
      this.readers = await LibraryService.getAllDocGia();
      if (this.readers.length > 0 && !this.activeReader) {
        this.activeReader = this.readers[0];
      }
    },
  },
  mounted() {
    this.loadReaders();
  },
};
</script>
