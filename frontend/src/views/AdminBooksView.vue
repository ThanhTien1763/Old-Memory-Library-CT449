<template>
  <div>
    <!-- Danh sách kho sách (Hình 22) -->
    <div v-if="!formMode">
      <div class="input-group mb-4 shadow-sm" style="max-width: 720px;">
        <input v-model="search" type="text" class="form-control" placeholder="Nhập thông tin cần tìm..." />
        <button class="btn btn-outline-secondary">
          <i class="fas fa-search me-1"></i> Tìm kiếm
        </button>
      </div>

      <div class="row g-4">
        <div class="col-md-5">
          <h4 class="fw-bold mb-3">
            Kho Sách <span class="badge bg-success fs-6">Tổng: {{ filteredBooks.length }}</span>
          </h4>
          <ul class="list-group shadow-sm mb-3">
            <li
              v-for="book in filteredBooks"
              :key="book._id"
              @click="activeBook = book"
              class="list-group-item list-group-item-action"
              :class="{ active: activeBook && activeBook._id === book._id }"
              style="cursor: pointer;"
            >
              {{ book.TenSach }}
            </li>
          </ul>

          <div class="d-flex gap-2">
            <button @click="loadBooks" class="btn btn-primary btn-sm">
              <i class="fas fa-redo me-1"></i> Làm mới
            </button>
            <button @click="openAddForm" class="btn btn-success btn-sm">
              <i class="fas fa-plus me-1"></i> Thêm mới
            </button>
            <button @click="deleteAll" class="btn btn-danger btn-sm">
              <i class="fas fa-trash me-1"></i> Xóa tất cả
            </button>
          </div>
        </div>

        <div class="col-md-7" v-if="activeBook">
          <h4 class="fw-bold mb-3">
            Chi tiết Sách <i class="fas fa-info-circle"></i>
          </h4>
          <div class="card shadow-sm border-0 p-3">
            <p class="mb-2"><strong>Tên sách:</strong> {{ activeBook.TenSach }}</p>
            <p class="mb-2"><strong>Đơn giá:</strong> {{ activeBook.DonGia }} VNĐ</p>
            <p class="mb-2"><strong>Số quyển còn:</strong> {{ activeBook.SoQuyen }}</p>
            <p class="mb-2"><strong>Năm xuất bản:</strong> {{ activeBook.NamXuatBan }}</p>
            <p class="mb-3"><strong>Tác giả:</strong> {{ activeBook.NguonGocTacGia }}</p>
            <div>
              <button @click="openEditForm(activeBook)" class="btn btn-warning btn-sm fw-semibold">
                <i class="fas fa-edit me-1"></i> Hiệu chỉnh
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Form Thêm mới / Hiệu chỉnh Sách (Hình 23, 24) -->
    <div v-else class="bg-white p-4 rounded shadow-sm">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4 class="fw-bold mb-0">{{ formMode === 'add' ? 'Thêm mới Sách' : 'Hiệu chỉnh Sách' }}</h4>
        <button @click="formMode = null" class="btn btn-outline-secondary btn-sm">Quay lại</button>
      </div>

      <form @submit.prevent="saveBook">
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label">Mã sách</label>
            <input v-model="bookForm.MaSach" type="text" class="form-control fw-bold text-primary" :readonly="formMode === 'edit'" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Tên sách</label>
            <input v-model="bookForm.TenSach" type="text" class="form-control" required />
          </div>
          <div class="col-md-6">
            <label class="form-label">Tác giả</label>
            <input v-model="bookForm.NguonGocTacGia" type="text" class="form-control" required />
          </div>
          <div class="col-md-6">
            <label class="form-label">Nhà Xuất Bản</label>
            <select v-model="bookForm.MaNXB" class="form-select">
              <option v-for="n in publishers" :key="n.MaNXB" :value="n.MaNXB">
                {{ n.TenNXB }} ({{ n.MaNXB }})
              </option>
            </select>
          </div>
          <div class="col-md-3">
            <label class="form-label">Đơn giá</label>
            <input v-model.number="bookForm.DonGia" type="number" class="form-control" />
          </div>
          <div class="col-md-3">
            <label class="form-label">Số quyển</label>
            <input v-model.number="bookForm.SoQuyen" type="number" class="form-control" required />
          </div>
          <div class="col-md-3">
            <label class="form-label">Năm XB</label>
            <input v-model.number="bookForm.NamXuatBan" type="number" class="form-control" />
          </div>
          <div class="col-md-3">
            <label class="form-label">Số trang</label>
            <input v-model.number="bookForm.SoTrang" type="number" class="form-control" />
          </div>
          <div class="col-12">
            <label class="form-label">Thể loại sách</label>
            <input v-model="bookForm.TheLoai" type="text" class="form-control" />
          </div>
          <div class="col-12">
            <label class="form-label">Mô tả sách</label>
            <textarea v-model="bookForm.MoTa" class="form-control" rows="3"></textarea>
          </div>
          <div class="col-12">
            <label class="form-label">Ảnh bìa</label>
            <input type="file" @change="onFileChange" class="form-control" accept="image/*" />
            <img v-if="previewImage" :src="previewImage" class="mt-2 rounded shadow-sm" style="height: 120px;" />
          </div>
        </div>

        <div class="mt-4 d-flex gap-2">
          <button type="submit" class="btn btn-primary">
            <i class="fas fa-save me-1"></i> Lưu
          </button>
          <button v-if="formMode === 'edit'" type="button" @click="deleteSingleBook" class="btn btn-danger">
            <i class="fas fa-trash me-1"></i> Xóa
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import Swal from "sweetalert2";
import LibraryService from "@/services/library.service";

export default {
  data() {
    return {
      books: [],
      publishers: [],
      search: "",
      activeBook: null,
      formMode: null,
      bookForm: {},
      selectedFile: null,
      previewImage: "",
    };
  },
  computed: {
    filteredBooks() {
      if (!this.search.trim()) return this.books;
      const q = this.search.toLowerCase();
      return this.books.filter(
        (b) => b.TenSach.toLowerCase().includes(q) || b.NguonGocTacGia.toLowerCase().includes(q)
      );
    },
  },
  methods: {
    async loadBooks() {
      this.books = await LibraryService.getAllSach();
      if (this.books.length > 0 && !this.activeBook) {
        this.activeBook = this.books[0];
      }
    },
    async loadPublishers() {
      this.publishers = await LibraryService.getAllNXB();
    },
    openAddForm() {
      this.formMode = "add";
      this.selectedFile = null;
      this.previewImage = "";
      this.bookForm = {
        MaSach: "MS" + Math.floor(100000 + Math.random() * 900000),
        TenSach: "",
        NguonGocTacGia: "",
        MaNXB: "NXB001",
        DonGia: 0,
        SoQuyen: 1,
        NamXuatBan: 2025,
        SoTrang: 320,
        TheLoai: "Văn học - Tiểu thuyết",
        MoTa: "",
      };
    },
    openEditForm(book) {
      this.formMode = "edit";
      this.selectedFile = null;
      this.previewImage = book.AnhBia;
      this.bookForm = { ...book };
    },
    onFileChange(e) {
      const file = e.target.files[0];
      if (file) {
        this.selectedFile = file;
        this.previewImage = URL.createObjectURL(file);
      }
    },
    async saveBook() {
      try {
        const fd = new FormData();
        Object.keys(this.bookForm).forEach((k) => {
          if (k !== "_id" && k !== "AnhBia") {
            fd.append(k, this.bookForm[k] ?? "");
          }
        });
        if (this.selectedFile) {
          fd.append("AnhBiaFile", this.selectedFile);
        }

        if (this.formMode === "add") {
          await LibraryService.createSach(fd);
          Swal.fire({ toast: true, position: "top-end", icon: "success", title: "Thêm sách thành công!", showConfirmButton: false, timer: 2500 });
        } else {
          await LibraryService.updateSach(this.bookForm._id, fd);
          Swal.fire({ toast: true, position: "top-end", icon: "success", title: "Cập nhật sách thành công!", showConfirmButton: false, timer: 2500 });
        }
        this.formMode = null;
        this.activeBook = null;
        await this.loadBooks();
      } catch (err) {
        Swal.fire("Lỗi lưu sách", err.response?.data?.message || err.message, "error");
      }
    },
    async deleteSingleBook() {
      const res = await Swal.fire({
        icon: "warning",
        title: "Bạn có chắc chắn?",
        text: "Bạn muốn xóa quyển sách này?",
        showCancelButton: true,
        confirmButtonText: "Đồng ý, Xóa!",
        cancelButtonText: "Hủy",
        confirmButtonColor: "#dc3545",
      });
      if (res.isConfirmed) {
        await LibraryService.deleteSach(this.bookForm._id);
        this.formMode = null;
        this.activeBook = null;
        await this.loadBooks();
      }
    },
    async deleteAll() {
      const res = await Swal.fire({
        icon: "warning",
        title: "Xóa toàn bộ kho sách?",
        showCancelButton: true,
        confirmButtonText: "Đồng ý",
        cancelButtonText: "Hủy",
      });
      if (res.isConfirmed) {
        await LibraryService.deleteAllSach();
        this.activeBook = null;
        await this.loadBooks();
      }
    },
  },
  mounted() {
    this.loadBooks();
    this.loadPublishers();
  },
};
</script>
