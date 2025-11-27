<script setup>
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <v-app>
    <!-- Navbar -->
    <v-app-bar app color="primary" dark flat>
      <v-container class="d-flex align-center justify-space-between">
        <!-- Logo o Título -->
        <div class="d-flex align-center">
          <v-icon size="32" class="mr-2">mdi-package-variant-closed</v-icon>
          <span class="text-h6 font-weight-bold">Panel de Órdenes</span>
        </div>

        <!-- Navegación -->
        <div>
          <RouterLink
            to="/"
            class="mx-3 text-white text-decoration-none nav-link"
            active-class="active-link"
          >
            Inicio
          </RouterLink>
          <RouterLink
            to="/realtime"
            class="mx-3 text-white text-decoration-none nav-link"
            active-class="active-link"
          >
            Órdenes en Vivo
          </RouterLink>
        </div>
      </v-container>
    </v-app-bar>

    <!-- Contenido principal -->
    <v-main class="bg-grey-lighten-5">
      <RouterView />
    </v-main>

    <!-- Footer -->
    <v-footer app color="primary" dark class="d-flex justify-center">
      <small>&copy; {{ new Date().getFullYear() }} - Sistema de Órdenes</small>
    </v-footer>
  </v-app>
</template>

<style scoped>
.nav-link {
  transition: opacity 0.2s ease;
}

.nav-link:hover {
  opacity: 0.8;
}

.active-link {
  font-weight: bold;
  text-decoration: underline;
}
</style>
