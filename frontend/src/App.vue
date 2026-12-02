<template>
  <div id="app" class="min-vh-100 d-flex flex-column bg-light">
    <AppHeader :user="currentUser" :role="currentRole" @logout="handleLogout" />
    <main class="container py-4 flex-grow-1">
      <router-view
        :user="currentUser"
        :role="currentRole"
        @auth-success="handleAuthSuccess"
        @user-updated="handleUserUpdated"
      />
    </main>
  </div>
</template>

<script>
import AppHeader from "@/components/AppHeader.vue";

export default {
  components: { AppHeader },
  data() {
    return {
      currentUser: JSON.parse(localStorage.getItem("oll_user") || "null"),
      currentRole: localStorage.getItem("oll_role") || "",
    };
  },
  methods: {
    handleAuthSuccess({ user, role }) {
      this.currentUser = user;
      this.currentRole = role;
      localStorage.setItem("oll_user", JSON.stringify(user));
      localStorage.setItem("oll_role", role);
      this.$router.push("/");
    },
    handleUserUpdated(updatedUser) {
      this.currentUser = updatedUser;
      localStorage.setItem("oll_user", JSON.stringify(updatedUser));
    },
    handleLogout() {
      this.currentUser = null;
      this.currentRole = "";
      localStorage.removeItem("oll_user");
      localStorage.removeItem("oll_role");
      this.$router.push("/login");
    },
  },
};
</script>
