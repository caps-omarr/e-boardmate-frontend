<template>
  <div class="home-page">
    <!-- Hero / Public Student Side -->
    <section class="home-hero-section">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <span class="hero-badge mb-4">
              <span>✓</span>
              Public Student Side
            </span>

            <h1 class="hero-title mb-4">
              Find verified boarding houses near
              <span>Talibon Polytechnic College.</span>
            </h1>

            <p class="hero-text mb-4">
              E-BoardMate is a front-end prototype where students can browse
              verified boarding houses, view location details, submit a demo
              reservation, and track reservation status.
            </p>

            <div class="d-flex flex-column flex-sm-row gap-3 mb-4">
              <RouterLink to="/map" class="btn btn-ebm-primary btn-lg px-4">
                View Map
              </RouterLink>

              <RouterLink to="/track-reservation" class="btn btn-ebm-outline btn-lg px-4">
                Track Reservation
              </RouterLink>
            </div>

            <div class="row g-3">
              <div class="col-6 col-md-4">
                <div class="home-stat-card">
                  <strong>3</strong>
                  <span>Main Interfaces</span>
                </div>
              </div>

              <div class="col-6 col-md-4">
                <div class="home-stat-card">
                  <strong>5+</strong>
                  <span>Student Features</span>
                </div>
              </div>

              <div class="col-12 col-md-4">
                <div class="home-stat-card">
                  <strong>TPC</strong>
                  <span>Location Focused</span>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="hero-preview-panel">
              <div class="preview-window">
                <div class="preview-topbar">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div class="preview-map-area">
                  <div class="preview-grid"></div>
                  <div class="preview-road preview-road-one"></div>
                  <div class="preview-road preview-road-two"></div>

                  <div class="preview-pin preview-pin-one">
                    🏠
                  </div>

                  <div class="preview-pin preview-pin-two">
                    🏠
                  </div>

                  <div class="preview-pin preview-pin-three">
                    🎓
                  </div>

                  <div class="preview-floating-card">
                    <div class="d-flex align-items-center gap-3">
                      <div class="preview-house-icon">
                        🏠
                      </div>

                      <div class="flex-grow-1">
                        <div class="d-flex justify-content-between gap-2 mb-1">
                          <h2 class="h6 fw-bold mb-0">
                            Green Haven Boarding House
                          </h2>

                          <span class="badge badge-verified rounded-pill">
                            Verified
                          </span>
                        </div>

                        <p class="small text-muted mb-2">
                          Near Talibon Polytechnic College
                        </p>

                        <div class="d-flex flex-wrap gap-2">
                          <span class="preview-pill">₱2,500 - ₱3,500</span>
                          <span class="preview-pill">Available</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p class="small text-muted text-center mb-0 mt-3">
                Front-end preview only. The interactive Leaflet map is available on the Map page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Expected Output / Three Main Interfaces -->
    <section class="expected-interface-section">
      <div class="container">
        <div class="interface-heading mb-5">
          <span class="expected-badge">
            Expected Output
          </span>

          <h2 class="interface-title">
            Three Main Interfaces of E-BoardMate
          </h2>

          <p class="interface-subtitle">
            The expected output is a working front-end prototype with public,
            owner, and administrator interfaces.
          </p>

          <div class="interface-heading-line"></div>
        </div>

        <div class="interface-panel">
          <!-- Interface 1 -->
          <article class="interface-row">
            <div class="interface-number interface-number-one">
              1
            </div>

            <div class="interface-content">
              <div class="d-flex flex-column flex-lg-row justify-content-between gap-3">
                <div>
                  <h3>Public Student Side</h3>

                  <p>
                    Homepage, map page, boarding house details page,
                    reservation form, and tracking page.
                  </p>
                </div>

                <div class="interface-actions">
                  <RouterLink to="/" class="btn btn-ebm-primary btn-sm">
                    Homepage
                  </RouterLink>

                  <RouterLink to="/map" class="btn btn-ebm-outline btn-sm">
                    Map Page
                  </RouterLink>

                  <RouterLink to="/track-reservation" class="btn btn-ebm-outline btn-sm">
                    Tracking Page
                  </RouterLink>
                </div>
              </div>

              <div class="feature-grid">
                <div class="feature-mini-card">
                  <span>🏠</span>
                  <strong>Homepage</strong>
                  <small>Landing page for students</small>
                </div>

                <div class="feature-mini-card">
                  <span>🗺️</span>
                  <strong>Map Page</strong>
                  <small>OpenStreetMap and satellite view</small>
                </div>

                <div class="feature-mini-card">
                  <span>📌</span>
                  <strong>Details View</strong>
                  <small>Boarding house information</small>
                </div>

                <div class="feature-mini-card">
                  <span>📝</span>
                  <strong>Reservation Form</strong>
                  <small>Front-end localStorage demo</small>
                </div>

                <div class="feature-mini-card">
                  <span>🔎</span>
                  <strong>Tracking Page</strong>
                  <small>Reference code and email search</small>
                </div>
              </div>
            </div>
          </article>

          <!-- Interface 2 -->
          <article class="interface-row">
            <div class="interface-number interface-number-two">
              2
            </div>

            <div class="interface-content">
              <div class="d-flex flex-column flex-lg-row justify-content-between gap-3">
                <div>
                  <h3>Owner Dashboard</h3>

                  <p>
                    Listing details, photo management, availability updates,
                    and reservation responses.
                  </p>
                </div>

                <div class="interface-actions">
                  <RouterLink to="/owner-dashboard" class="btn btn-ebm-primary btn-sm">
                    Open Owner Dashboard
                  </RouterLink>
                </div>
              </div>

              <div class="feature-grid">
                <div class="feature-mini-card">
                  <span>📋</span>
                  <strong>Listing Details</strong>
                  <small>Sample boarding house records</small>
                </div>

                <div class="feature-mini-card">
                  <span>📷</span>
                  <strong>Photo Management</strong>
                  <small>Photo upload UI mockup</small>
                </div>

                <div class="feature-mini-card">
                  <span>✅</span>
                  <strong>Availability</strong>
                  <small>Available, few slots, occupied</small>
                </div>

                <div class="feature-mini-card">
                  <span>💬</span>
                  <strong>Reservation Responses</strong>
                  <small>Approve and reject visual actions</small>
                </div>
              </div>
            </div>
          </article>

          <!-- Interface 3 -->
          <article class="interface-row">
            <div class="interface-number interface-number-three">
              3
            </div>

            <div class="interface-content">
              <div class="d-flex flex-column flex-lg-row justify-content-between gap-3">
                <div>
                  <h3>Super Admin Panel</h3>

                  <p>
                    Owner accounts, listing verification, deactivation,
                    monitoring, and basic reports.
                  </p>
                </div>

                <div class="interface-actions">
                  <RouterLink to="/admin-dashboard" class="btn btn-ebm-primary btn-sm">
                    Open Super Admin Panel
                  </RouterLink>
                </div>
              </div>

              <div class="feature-grid">
                <div class="feature-mini-card">
                  <span>👤</span>
                  <strong>Owner Accounts</strong>
                  <small>Owner account table mockup</small>
                </div>

                <div class="feature-mini-card">
                  <span>🛡️</span>
                  <strong>Verification</strong>
                  <small>Pending listing review UI</small>
                </div>

                <div class="feature-mini-card">
                  <span>🚫</span>
                  <strong>Deactivation</strong>
                  <small>Admin action visual mockup</small>
                </div>

                <div class="feature-mini-card">
                  <span>📊</span>
                  <strong>Reports</strong>
                  <small>Basic system summary preview</small>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Public Student Features -->
    <section class="section-padding">
      <div class="container">
        <div class="text-center mb-5">
          <span class="mini-label mb-3">
            Public Student Features
          </span>

          <h2 class="section-title h1 mb-3">
            Built for simple student browsing and reservation.
          </h2>

          <p class="section-subtitle mx-auto mb-0" style="max-width: 760px;">
            Students do not need to log in. They can view verified listings,
            check details, submit a demo reservation, and track it using a
            reference code.
          </p>
        </div>

        <div class="row g-4">
          <div class="col-md-4">
            <div class="ebm-soft-card h-100 p-4">
              <div class="feature-icon">📍</div>

              <h3 class="h5 fw-bold mb-3">
                Map-Based Search
              </h3>

              <p class="section-subtitle mb-0">
                Students can view boarding house markers near Talibon Polytechnic
                College using an interactive Leaflet map.
              </p>
            </div>
          </div>

          <div class="col-md-4">
            <div class="ebm-soft-card h-100 p-4">
              <div class="feature-icon">✅</div>

              <h3 class="h5 fw-bold mb-3">
                Verified Listings
              </h3>

              <p class="section-subtitle mb-0">
                The public side displays only mock verified or approved boarding
                houses for a safer browsing experience.
              </p>
            </div>
          </div>

          <div class="col-md-4">
            <div class="ebm-soft-card h-100 p-4">
              <div class="feature-icon">📝</div>

              <h3 class="h5 fw-bold mb-3">
                Demo Reservation
              </h3>

              <p class="section-subtitle mb-0">
                Students can submit a front-end-only reservation form and track
                it using a generated reference code.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Role Entry Cards -->
    <section class="section-padding pt-0">
      <div class="container">
        <div class="text-center mb-5">
          <span class="mini-label mb-3">
            Interface Navigation
          </span>

          <h2 class="section-title h1 mb-3">
            Open each expected output interface.
          </h2>

          <p class="section-subtitle mx-auto mb-0" style="max-width: 740px;">
            These pages are front-end-only mockups for presentation and defense.
            They do not include real authentication, database, or backend logic.
          </p>
        </div>

        <div class="row g-4">
          <div class="col-lg-4">
            <div class="role-card h-100">
              <div class="role-icon role-icon-student">
                🎓
              </div>

              <h3>Public Student Side</h3>

              <p>
                Browse verified boarding houses, view map locations, submit
                demo reservations, and track reservation status.
              </p>

              <div class="d-grid gap-2">
                <RouterLink to="/map" class="btn btn-ebm-primary">
                  View Map
                </RouterLink>

                <RouterLink to="/track-reservation" class="btn btn-ebm-outline">
                  Track Reservation
                </RouterLink>
              </div>
            </div>
          </div>

          <div class="col-lg-4">
            <div class="role-card h-100">
              <div class="role-icon role-icon-owner">
                🏠
              </div>

              <h3>Owner Dashboard</h3>

              <p>
                Visual dashboard for listing details, photo upload mockup,
                availability updates, and reservation responses.
              </p>

              <RouterLink to="/owner-dashboard" class="btn btn-ebm-primary w-100">
                Open Owner Dashboard
              </RouterLink>
            </div>
          </div>

          <div class="col-lg-4">
            <div class="role-card h-100">
              <div class="role-icon role-icon-admin">
                🛡️
              </div>

              <h3>Super Admin Panel</h3>

              <p>
                Visual dashboard for owner accounts, listing verification,
                monitoring, deactivation, and basic reports.
              </p>

              <RouterLink to="/admin-dashboard" class="btn btn-ebm-primary w-100">
                Open Super Admin Panel
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- About -->
    <section class="section-padding pt-0">
      <div class="container">
        <div class="about-card">
          <div class="row align-items-center g-4">
            <div class="col-lg-7">
              <span class="mini-label mb-3">
                About E-BoardMate
              </span>

              <h2 class="section-title h1 mb-3">
                A front-end prototype prepared for future Laravel API integration.
              </h2>

              <p class="section-subtitle mb-0">
                This version focuses on the user interface and user experience of
                the system. It uses mock data and localStorage only, making it
                safe for front-end presentation while still showing the expected
                public, owner, and administrator interfaces.
              </p>
            </div>

            <div class="col-lg-5">
              <div class="about-check-card">
                <h3 class="h5 fw-bold mb-3">
                  Prototype Coverage
                </h3>

                <ul class="list-unstyled d-grid gap-3 mb-0">
                  <li>
                    <span>✓</span>
                    Public student side completed
                  </li>

                  <li>
                    <span>✓</span>
                    Owner dashboard mockup completed
                  </li>

                  <li>
                    <span>✓</span>
                    Super admin panel mockup completed
                  </li>

                  <li>
                    <span>✓</span>
                    Ready for future backend integration
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  overflow: hidden;
}

.home-hero-section {
  padding: 92px 0 74px;
}

.home-stat-card {
  height: 100%;
  padding: 1.15rem;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid var(--ebm-border);
  border-radius: 24px;
  box-shadow: var(--ebm-shadow-sm);
}

.home-stat-card strong {
  display: block;
  color: var(--ebm-primary-dark);
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 0.4rem;
}

.home-stat-card span {
  display: block;
  color: var(--ebm-muted);
  font-size: 0.82rem;
  font-weight: 600;
}

.hero-preview-panel {
  position: relative;
  padding: 1.25rem;
  border-radius: 36px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid var(--ebm-border);
  box-shadow: var(--ebm-shadow-lg);
}

.hero-preview-panel::before {
  content: '';
  position: absolute;
  inset: -18px;
  border-radius: 46px;
  background: linear-gradient(135deg, rgba(63, 143, 104, 0.12), rgba(47, 127, 143, 0.1));
  z-index: -1;
}

.preview-window {
  overflow: hidden;
  border-radius: 28px;
  background: #ffffff;
  border: 1px solid var(--ebm-border);
}

.preview-topbar {
  display: flex;
  gap: 0.45rem;
  padding: 0.9rem 1rem;
  border-bottom: 1px solid var(--ebm-border);
  background: #f8fcfa;
}

.preview-topbar span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--ebm-border);
}

.preview-map-area {
  position: relative;
  min-height: 390px;
  background:
    linear-gradient(135deg, rgba(63, 143, 104, 0.14), rgba(47, 127, 143, 0.12)),
    #eef7f2;
}

.preview-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(31, 45, 43, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(31, 45, 43, 0.06) 1px, transparent 1px);
  background-size: 34px 34px;
}

.preview-road {
  position: absolute;
  height: 74px;
  width: 135%;
  left: -18%;
  background: rgba(255, 255, 255, 0.62);
  border-top: 1px solid rgba(63, 143, 104, 0.18);
  border-bottom: 1px solid rgba(63, 143, 104, 0.18);
}

.preview-road-one {
  top: 42%;
  transform: rotate(-16deg);
}

.preview-road-two {
  top: 36%;
  transform: rotate(28deg);
}

.preview-pin {
  position: absolute;
  width: 46px;
  height: 46px;
  border-radius: 50% 50% 50% 12px;
  transform: rotate(-45deg);
  background: var(--ebm-primary);
  border: 4px solid #ffffff;
  box-shadow: 0 14px 30px rgba(31, 45, 43, 0.24);
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-pin {
  font-size: 1.05rem;
}

.preview-pin-one {
  top: 82px;
  left: 80px;
}

.preview-pin-two {
  top: 190px;
  right: 95px;
  background: var(--ebm-accent);
}

.preview-pin-three {
  bottom: 82px;
  left: 155px;
  background: var(--ebm-secondary);
}

.preview-pin-one,
.preview-pin-two,
.preview-pin-three {
  color: #ffffff;
}

.preview-pin::first-letter {
  transform: rotate(45deg);
}

.preview-floating-card {
  position: absolute;
  left: 22px;
  right: 22px;
  bottom: 22px;
  padding: 1rem;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid var(--ebm-border);
  box-shadow: var(--ebm-shadow);
}

.preview-house-icon {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  background: var(--ebm-primary-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.55rem;
  flex-shrink: 0;
}

.preview-pill {
  display: inline-flex;
  padding: 0.38rem 0.65rem;
  border-radius: 999px;
  background: var(--ebm-secondary-soft);
  color: #246473;
  font-size: 0.75rem;
  font-weight: 700;
}

/* Expected output interface section */
.expected-interface-section {
  padding: 76px 0;
  background:
    radial-gradient(circle at top left, rgba(47, 127, 143, 0.13), transparent 26%),
    #f7f1e6;
}

.interface-heading {
  max-width: 920px;
}

.expected-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 150px;
  padding: 0.5rem 1.1rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  background: #007f83;
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.interface-title {
  color: #203332;
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 800;
  letter-spacing: -1.2px;
  margin-bottom: 0.75rem;
}

.interface-subtitle {
  color: #667370;
  font-size: 1rem;
  line-height: 1.7;
  margin-bottom: 1rem;
}

.interface-heading-line {
  width: 82px;
  height: 6px;
  border-radius: 999px;
  background: #e7b738;
}

.interface-panel {
  padding: 2rem;
  background: #ffffff;
  border: 1px solid #cfe0dc;
  border-radius: 22px;
  box-shadow: 0 20px 50px rgba(31, 45, 43, 0.06);
}

.interface-row {
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 1.35rem;
  padding: 2rem 0;
  border-bottom: 1px solid var(--ebm-border);
}

.interface-row:first-child {
  padding-top: 0;
}

.interface-row:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.interface-number {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  flex-shrink: 0;
}

.interface-number-one {
  background: #007f83;
}

.interface-number-two {
  background: #6db95f;
}

.interface-number-three {
  background: #e7b738;
}

.interface-content h3 {
  color: #203332;
  font-size: 1.4rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.interface-content p {
  color: #4f5f5c;
  max-width: 660px;
  font-size: 0.98rem;
  line-height: 1.55;
  margin-bottom: 0;
}

.interface-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  align-content: flex-start;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.8rem;
  margin-top: 1.25rem;
}

.feature-mini-card {
  min-height: 132px;
  padding: 1rem;
  border-radius: 20px;
  background: #f8fcfa;
  border: 1px solid var(--ebm-border);
}

.feature-mini-card span {
  display: block;
  font-size: 1.35rem;
  margin-bottom: 0.65rem;
}

.feature-mini-card strong {
  display: block;
  color: var(--ebm-text);
  font-size: 0.88rem;
  font-weight: 800;
  margin-bottom: 0.25rem;
}

.feature-mini-card small {
  color: var(--ebm-muted);
  font-size: 0.76rem;
  line-height: 1.35;
}

/* Role cards */
.role-card {
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid var(--ebm-border);
  border-radius: 30px;
  box-shadow: var(--ebm-shadow);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.role-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--ebm-shadow-lg);
}

.role-icon {
  width: 72px;
  height: 72px;
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.9rem;
  margin-bottom: 1.25rem;
}

.role-icon-student {
  background: var(--ebm-primary-soft);
}

.role-icon-owner {
  background: var(--ebm-secondary-soft);
}

.role-icon-admin {
  background: var(--ebm-accent-soft);
}

.role-card h3 {
  color: var(--ebm-text);
  font-size: 1.35rem;
  font-weight: 800;
  margin-bottom: 0.75rem;
}

.role-card p {
  color: var(--ebm-muted);
  line-height: 1.75;
  margin-bottom: 1.25rem;
}

/* About */
.about-card {
  padding: 2rem;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid var(--ebm-border);
  border-radius: 34px;
  box-shadow: var(--ebm-shadow);
}

.about-check-card {
  padding: 1.35rem;
  background: #f8fcfa;
  border: 1px solid var(--ebm-border);
  border-radius: 26px;
}

.about-check-card li {
  display: flex;
  gap: 0.7rem;
  color: var(--ebm-muted);
  line-height: 1.5;
}

.about-check-card li span {
  color: var(--ebm-primary-dark);
  font-weight: 800;
}

@media (max-width: 1199.98px) {
  .feature-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 991.98px) {
  .home-hero-section {
    padding: 70px 0 60px;
  }

  .hero-preview-panel {
    margin-top: 1rem;
  }

  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 767.98px) {
  .expected-interface-section {
    padding: 56px 0;
  }

  .interface-panel {
    padding: 1.25rem;
    border-radius: 20px;
  }

  .interface-row {
    grid-template-columns: 42px 1fr;
    gap: 1rem;
    padding: 1.6rem 0;
  }

  .interface-number {
    width: 42px;
    height: 42px;
  }

  .interface-content h3 {
    font-size: 1.15rem;
  }

  .interface-content p {
    font-size: 0.92rem;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }

  .feature-mini-card {
    min-height: auto;
  }

  .preview-map-area {
    min-height: 340px;
  }

  .preview-floating-card {
    left: 14px;
    right: 14px;
    bottom: 14px;
  }

  .about-card {
    padding: 1.25rem;
    border-radius: 26px;
  }
}

@media (max-width: 575.98px) {
  .home-hero-section {
    padding: 56px 0 48px;
  }

  .hero-preview-panel {
    padding: 0.9rem;
    border-radius: 28px;
  }

  .preview-window {
    border-radius: 22px;
  }

  .preview-map-area {
    min-height: 315px;
  }

  .preview-pin-one {
    left: 44px;
  }

  .preview-pin-two {
    right: 46px;
  }

  .preview-pin-three {
    left: 118px;
  }

  .preview-house-icon {
    width: 54px;
    height: 54px;
  }

  .interface-actions {
    width: 100%;
  }

  .interface-actions .btn {
    width: 100%;
  }
}
</style>