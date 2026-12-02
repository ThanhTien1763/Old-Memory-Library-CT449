import { createWebHistory, createRouter } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import LoginView from "@/views/LoginView.vue";
import RegisterView from "@/views/RegisterView.vue";
import BorrowHistoryView from "@/views/BorrowHistoryView.vue";
import ProfileView from "@/views/ProfileView.vue";
import AdminBooksView from "@/views/AdminBooksView.vue";
import AdminReadersView from "@/views/AdminReadersView.vue";
import AdminPublishersView from "@/views/AdminPublishersView.vue";
import AdminBorrowsView from "@/views/AdminBorrowsView.vue";

const routes = [
    { path: "/", name: "home", component: HomeView },
    { path: "/login", name: "login", component: LoginView },
    { path: "/register", name: "register", component: RegisterView },
    { path: "/history", name: "history", component: BorrowHistoryView },
    { path: "/profile", name: "profile", component: ProfileView },
    { path: "/admin/books", name: "admin.books", component: AdminBooksView },
    { path: "/admin/readers", name: "admin.readers", component: AdminReadersView },
    { path: "/admin/publishers", name: "admin.publishers", component: AdminPublishersView },
    { path: "/admin/borrows", name: "admin.borrows", component: AdminBorrowsView },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

export default router;
