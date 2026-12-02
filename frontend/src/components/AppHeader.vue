<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark px-4 py-2 shadow-sm">
    <div class="container-fluid">
<router-link class="navbar-brand fw-bold fs-4" to="/">Old Memory Library</router-link>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNav">
        <!-- Menu trái theo phân quyền -->
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <!-- Khách vãng lai & Độc giả -->
          <template v-if="role !== 'admin'">
            <li class="nav-item">
              <router-link class="nav-link" to="/">
                <i class="fas fa-home me-1"></i> Trang chủ Sách
              </router-link>
            </li>
            <li class="nav-item" v-if="role === 'docgia'">
              <router-link class="nav-link" to="/history">
                <i class="fas fa-history me-1"></i> Lịch sử mượn
              </router-link>
            </li>
          </template>

          <!-- Admin -->
          <template v-else>
            <li class="nav-item">
              <router-link class="nav-link" to="/admin/books">Quản lý Sách</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/admin/readers">Quản lý Độc giả</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/admin/publishers">Quản lý Nhà Xuất Bản</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/admin/borrows">Duyệt Mượn Trả Sách</router-link>
            </li>
          </template>
        </ul>

        <!-- Menu phải -->
        <div class="d-flex align-items-center gap-3">
          <template v-if="!user">
            <router-link class="nav-link text-light" to="/login">
              <i class="fas fa-sign-in-alt me-1"></i> Đăng nhập
            </router-link>
            <router-link class="nav-link text-light" to="/register">
              Đăng ký
            </router-link>
          </template>

          <template v-else-if="role === 'docgia'">
            <router-link to="/profile" class="text-warning text-decoration-none fw-semibold">
              <i class="fas fa-user-circle me-1"></i> Xin chào, {{ user.HoLot }} {{ user.Ten }}
            </router-link>
            <button @click="$emit('logout')" class="btn btn-outline-danger btn-sm">
              <i class="fas fa-sign-out-alt me-1"></i> Đăng xuất
            </button>
          </template>

          <template v-else-if="role === 'admin'">
            <span class="text-warning fw-semibold">
              <i class="fas fa-user-shield me-1"></i> Xin chào, {{ user.HoTenNV || 'Quản trị viên' }}
            </span>
            <button @click="$emit('logout')" class="btn btn-outline-danger btn-sm">
              <i class="fas fa-sign-out-alt me-1"></i> Đăng xuất
            </button>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  props: {
    user: Object,
    role: String,
  },
  emits: ["logout"],
};
</script>
