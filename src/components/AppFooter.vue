<template>
  <footer class="app-footer border-top">
    <div class="container py-5">
      <div class="row gy-4 align-items-start">
        <div class="col-lg-5">
          <div class="d-flex align-items-center gap-2 mb-3">
            <span class="brand-icon">EBM</span>

            <div>
              <h2 class="footer-brand h5 mb-0">E-BoardMate</h2>
              <small class="text-muted">Front-end prototype</small>
            </div>
          </div>

          <p class="text-muted mb-0">
            A premium, student-friendly boarding house locator and reservation interface
            for Talibon Polytechnic College.
          </p>
        </div>

        <div class="col-6 col-lg-3">
          <h3 class="h6 fw-bold mb-3">Public Pages</h3>

          <div class="d-flex flex-column gap-2">
            <RouterLink class="footer-link" to="/">Home</RouterLink>
            <RouterLink class="footer-link" to="/map">View Map</RouterLink>
            <RouterLink class="footer-link" to="/track-reservation">
              Track Reservation
            </RouterLink>
          </div>
        </div>

        <div class="col-6 col-lg-4">
          <h3 class="h6 fw-bold mb-3">System Note</h3>

          <p class="small text-muted mb-0">
            This version uses mock data and localStorage only. It is prepared for
            future Laravel API integration but does not include backend logic.
          </p>
        </div>
      </div>

      <hr class="my-4">

      <div class="d-flex flex-column flex-md-row justify-content-between gap-2">
        <p class="small text-muted mb-0">
          Vue.js · Bootstrap 5 · Leaflet · OpenStreetMap · Esri Satellite
        </p>

        <p class="small text-muted mb-0">
          Capstone front-end demo
        </p>
      </div>
    </div>
  </footer>
</template>