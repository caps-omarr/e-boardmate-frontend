<template>
  <nav class="navbar navbar-expand-lg navbar-light sticky-top app-navbar">
    <div class="container">
      <RouterLink
        class="navbar-brand d-flex align-items-center gap-2"
        to="/"
        @click="closeNavbar"
      >
        <span class="brand-icon">EBM</span>

        <div class="d-flex flex-column lh-sm">
          <span class="brand-text">E-BoardMate</span>
          <small class="text-muted d-none d-sm-inline">
            Front-End Prototype
          </small>
        </div>
      </RouterLink>

      <button
        class="navbar-toggler border-0 shadow-none"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbar"
        aria-controls="mainNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="mainNavbar" class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
          <li class="nav-item">
            <RouterLink
              class="nav-link"
              to="/"
              @click="closeNavbar"
            >
              Public Student Side
            </RouterLink>
          </li>

          <li class="nav-item">
            <RouterLink
              class="nav-link"
              to="/owner-dashboard"
              @click="closeNavbar"
            >
              Owner Dashboard
            </RouterLink>
          </li>

          <li class="nav-item">
            <RouterLink
              class="nav-link"
              to="/admin-dashboard"
              @click="closeNavbar"
            >
              Super Admin Panel
            </RouterLink>
          </li>

          <li class="nav-item mt-3 mt-lg-0 ms-lg-2">
            <RouterLink
              class="btn btn-ebm-primary btn-sm px-4 py-2"
              to="/map"
              @click="closeNavbar"
            >
              View Map
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { Collapse } from 'bootstrap';

function closeNavbar() {
  const navbarElement = document.getElementById('mainNavbar');

  if (!navbarElement) {
    return;
  }

  const isNavbarOpen = navbarElement.classList.contains('show');

  if (isNavbarOpen) {
    const navbarCollapse = Collapse.getOrCreateInstance(navbarElement);
    navbarCollapse.hide();
  }
}
</script>