<template>
  <div>
    <!-- Thanh tìm kiếm & lọc -->
    <div class="row justify-content-center mb-4 g-2">
      <div class="col-md-6">
        <div class="input-group shadow-sm">
          <span class="input-group-text bg-white border-end-0">
            <i class="fas fa-search text-muted"></i>
          </span>
          <input
            v-model="searchQuery"
            type="text"
            class="form-control border-start-0"
            placeholder="Tìm kiếm tên sách hoặc tác giả..."
          />
        </div>
      </div>
      <div class="col-md-3">
        <select v-model="sortOption" class="form-select shadow-sm">
          <option value="default">Mặc định</option>
          <option value="az">Tên sách (A - Z)</option>
          <option value="za">Tên sách (Z - A)</option>
          <option value="available">Còn sách trong kho</option>
        </select>
      </div>
    </div>

    <!-- Lưới danh sách sách -->
    <div class="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">
      <div class="col" v-for="book in filteredBooks" :key="book._id">
        <div class="card h-100 shadow-sm border-0 rounded-3">
          <div class="p-3 text-center bg-white rounded-top">
            <img
              :src="book.AnhBia"
              :alt="book.TenSach"
              class="img-fluid rounded shadow-sm"
              style="height: 250px; object-fit: cover;"
            />
          </div>
          <div class="card-body d-flex flex-column">
            <h6 class="card-title fw-bold text-uppercase mb-1">{{ book.TenSach }}</h6>
            <p class="text-muted small mb-2">
              <strong>Tác giả:</strong> {{ book.NguonGocTacGia }}
            </p>
            <p class="small mb-3">
              <strong>Còn lại:</strong>
              <span class="badge bg-info text-dark ms-1">{{ book.SoQuyen }} quyển</span>
            </p>

            <div class="mt-auto d-grid gap-2">
              <button @click="openDetail(book)" class="btn btn-outline-secondary btn-sm">
                Xem chi tiết
              </button>
              <button
                @click="handleBorrow(book)"
                class="btn btn-outline-secondary btn-sm"
                :disabled="book.SoQuyen <= 0"
              >
                {{ book.SoQuyen > 0 ? 'Mượn sách' : 'Hết sách' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Chi Tiết Sách (Hình 10) -->
    <div v-if="selectedBook" class="modal fade show d-block" tabindex="-1" style="background: rgba(0,0,0,0.55);">
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg">
          <div class="modal-header border-bottom">
            <h5 class="modal-title fw-bold">Chi Tiết Sách</h5>
            <button type="button" class="btn-close" @click="selectedBook = null"></button>
          </div>
          <div class="modal-body">
            <div class="row g-3">
              <div class="col-md-4 text-center">
                <label class="form-label fw-bold text-muted small d-block text-start">ẢNH BÌA</label>
                <img :src="selectedBook.AnhBia" class="img-fluid rounded shadow" style="max-height: 310px;" />
              </div>
              <div class="col-md-8">
                <div class="mb-2">
                  <label class="form-label fw-bold text-muted small">TÊN SÁCH</label>
                  <input type="text" class="form-control bg-light" :value="selectedBook.TenSach" readonly />
                </div>
                <div class="row g-2 mb-2">
                  <div class="col-6">
                    <label class="form-label fw-bold text-muted small">TÁC GIẢ</label>
                    <input type="text" class="form-control bg-light" :value="selectedBook.NguonGocTacGia" readonly />
                  </div>
                  <div class="col-6">
                    <label class="form-label fw-bold text-muted small">MÃ SÁCH</label>
                    <input type="text" class="form-control bg-light" :value="selectedBook.MaSach" readonly />
                  </div>
                </div>
                <div class="row g-2 mb-2">
                  <div class="col-6">
                    <label class="form-label fw-bold text-muted small">ĐƠN GIÁ (VNĐ)</label>
                    <input type="text" class="form-control bg-light" :value="selectedBook.DonGia" readonly />
                  </div>
                  <div class="col-6">
                    <label class="form-label fw-bold text-muted small">SỐ LƯỢNG CÒN</label>
                    <input type="text" class="form-control bg-light" :value="selectedBook.SoQuyen" readonly />
                  </div>
                </div>
                <div class="row g-2 mb-2">
                  <div class="col-6">
                    <label class="form-label fw-bold text-muted small">NĂM XUẤT BẢN</label>
                    <input type="text" class="form-control bg-light" :value="selectedBook.NamXuatBan" readonly />
                  </div>
                  <div class="col-6">
                    <label class="form-label fw-bold text-muted small">NHÀ XUẤT BẢN</label>
                    <input type="text" class="form-control bg-light" :value="selectedBook.MaNXB" readonly />
                  </div>
                </div>
                <div class="row g-2">
                  <div class="col-6">
                    <label class="form-label fw-bold text-muted small">THỂ LOẠI</label>
                    <input type="text" class="form-control bg-light" :value="selectedBook.TheLoai" readonly />
                  </div>
                  <div class="col-6">
                    <label class="form-label fw-bold text-muted small">SỐ TRANG</label>
                    <input type="text" class="form-control bg-light" :value="selectedBook.SoTrang" readonly />
                  </div>
                </div>
              </div>
              <div class="col-12">
                <label class="form-label fw-bold text-muted small">MÔ TẢ</label>
                <textarea class="form-control bg-light" rows="3" readonly :value="selectedBook.MoTa"></textarea>
              </div>
            </div>
          </div>
          <div class="modal-footer border-0">
            <button @click="handleBorrow(selectedBook)" class="btn btn-dark px-4 fw-bold">
              MƯỢN SÁCH NÀY
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Swal from "sweetalert2";
import LibraryService from "@/services/library.service";

export default {
  props: {
    user: Object,
    role: String,
  },
  data() {
    return {
      books: [],
      searchQuery: "",
      sortOption: "default",
      selectedBook: null,
    };
  },
  computed: {
    filteredBooks() {
      let list = [...this.books];
      if (this.searchQuery.trim()) {
        const q = this.searchQuery.toLowerCase();
        list = list.filter(
          (b) =>
            b.TenSach.toLowerCase().includes(q) ||
            b.NguonGocTacGia.toLowerCase().includes(q)
        );
      }
      if (this.sortOption === "az") {
        list.sort((a, b) => a.TenSach.localeCompare(b.TenSach));
      } else if (this.sortOption === "za") {
        list.sort((a, b) => b.TenSach.localeCompare(a.TenSach));
      } else if (this.sortOption === "available") {
        list = list.filter((b) => b.SoQuyen > 0);
      }
      return list;
    },
  },
  methods: {
    async loadBooks() {
      this.books = await LibraryService.getAllSach();
    },
    openDetail(book) {
      this.selectedBook = book;
    },
    async handleBorrow(book) {
      this.selectedBook = null;
      // Khách vãng lai hoặc Admin bấm mượn sách -> chuyển sang Đăng nhập + Toast cảnh báo (Hình 11 & 21)
      if (!this.user || this.role !== "docgia") {
        this.$router.push({
          path: "/login",
          query: { warn: "Vui lòng đăng nhập với tư cách Độc giả để mượn sách!" },
        });
        return;
      }

      // Độc giả xác nhận mượn sách (Hình 15)
      const confirmResult = await Swal.fire({
        icon: "question",
        title: "Xác nhận mượn",
        text: `Xác nhận mượn sách "${book.TenSach}"?`,
        showCancelButton: true,
        confirmButtonText: "Đồng ý",
        cancelButtonText: "Hủy",
        confirmButtonColor: "#198754",
      });

      if (confirmResult.isConfirmed) {
        try {
          const res = await LibraryService.createMuonSach({
            MaDocGia: this.user.MaDocGia,
            MaSach: book.MaSach,
          });
          this.$router.push({
            path: "/history",
            query: { toast: res.message },
          });
        } catch (err) {
          Swal.fire("Lỗi", err.response?.data?.message || "Không thể mượn sách", "error");
        }
      }
    },
  },
  mounted() {
    this.loadBooks();
  },
};
</script>
