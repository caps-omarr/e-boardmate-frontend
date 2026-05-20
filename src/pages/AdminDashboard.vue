<template>
  <div class="dashboard-page admin-dashboard-page">
    <section class="dashboard-hero-section">
      <div class="container">
        <div class="row align-items-end g-4">
          <div class="col-lg-7">
            <span class="mini-label mb-3">
              🛡️ Super Admin Dashboard Mockup
            </span>

            <h1 class="section-title dashboard-title mb-3">
              Monitor listings, owners, and reservations.
            </h1>

            <p class="section-subtitle mb-0">
              This is a front-end-only super admin dashboard preview for listing
              verification, owner account monitoring, and system summary reports.
            </p>
          </div>

          <div class="col-lg-5">
            <div class="dashboard-user-card">
              <div class="dashboard-avatar admin-avatar">
                SA
              </div>

              <div>
                <h2 class="h5 fw-bold mb-1">
                  Super Admin
                </h2>

                <p class="text-muted mb-0">
                  E-BoardMate System Administrator
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="row g-3 mt-4">
          <div class="col-6 col-lg-3">
            <div class="dashboard-stat-card">
              <span>Total Listings</span>
              <strong>{{ totalListings }}</strong>
            </div>
          </div>

          <div class="col-6 col-lg-3">
            <div class="dashboard-stat-card">
              <span>Verified / Approved</span>
              <strong>{{ approvedListingsCount }}</strong>
            </div>
          </div>

          <div class="col-6 col-lg-3">
            <div class="dashboard-stat-card">
              <span>Pending Listings</span>
              <strong>{{ pendingListingsCount }}</strong>
            </div>
          </div>

          <div class="col-6 col-lg-3">
            <div class="dashboard-stat-card">
              <span>Reservations</span>
              <strong>{{ reservations.length }}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="dashboard-content-section">
      <div class="container">
        <div class="row g-4">
          <div class="col-xl-4">
            <div class="dashboard-side-card mb-4">
              <h2 class="h5 fw-bold mb-3">
                Admin Quick Actions
              </h2>

              <div class="d-grid gap-2">
                <button
                  type="button"
                  class="btn btn-ebm-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#adminOwnerModal"
                >
                  Create Owner Account
                </button>

                <button
                  type="button"
                  class="btn btn-ebm-outline"
                  data-bs-toggle="modal"
                  data-bs-target="#adminReportModal"
                >
                  View Report Mockup
                </button>
              </div>

              <div class="dashboard-note mt-4">
                <strong>Front-end note:</strong>
                These actions are visual only. In the final system, super admin features
                will be protected by authentication and connected to Laravel API endpoints.
              </div>
            </div>

            <div class="dashboard-side-card">
              <h2 class="h5 fw-bold mb-3">
                System Summary
              </h2>

              <div class="admin-summary-list">
                <div>
                  <span>Available Listings</span>
                  <strong>{{ availableListingsCount }}</strong>
                </div>

                <div>
                  <span>Fully Occupied</span>
                  <strong>{{ fullyOccupiedCount }}</strong>
                </div>

                <div>
                  <span>Rejected Listings</span>
                  <strong>{{ rejectedListingsCount }}</strong>
                </div>

                <div>
                  <span>Owner Accounts</span>
                  <strong>{{ ownerAccounts.length }}</strong>
                </div>
              </div>
            </div>
          </div>

          <div class="col-xl-8">
            <div class="dashboard-main-card mb-4">
              <div class="dashboard-card-header">
                <div>
                  <h2 class="h5 fw-bold mb-1">
                    Pending Listing Verification
                  </h2>

                  <p class="small text-muted mb-0">
                    Sample pending listings waiting for admin review.
                  </p>
                </div>

                <span class="badge badge-pending rounded-pill">
                  {{ pendingListings.length }} Pending
                </span>
              </div>

              <div v-if="pendingListings.length > 0" class="table-responsive dashboard-table-wrapper">
                <table class="table align-middle dashboard-table mb-0">
                  <thead>
                    <tr>
                      <th>Listing</th>
                      <th>Owner</th>
                      <th>Price</th>
                      <th>Room Type</th>
                      <th>Status</th>
                      <th class="text-end">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr
                      v-for="listing in pendingListings"
                      :key="listing.id"
                    >
                      <td>
                        <div class="admin-listing-cell">
                          <img
                            :src="listing.images?.[0]"
                            :alt="`${listing.name} photo`"
                          >

                          <div>
                            <strong>{{ listing.name }}</strong>
                            <small>{{ listing.address }}</small>
                          </div>
                        </div>
                      </td>

                      <td>{{ listing.owner_name }}</td>
                      <td>{{ listing.price }}</td>
                      <td>{{ listing.room_type }}</td>

                      <td>
                        <span class="badge badge-pending rounded-pill">
                          {{ listing.verification_status }}
                        </span>
                      </td>

                      <td class="text-end">
                        <div class="btn-group btn-group-sm">
                          <button
                            type="button"
                            class="btn btn-outline-success"
                          >
                            Verify
                          </button>

                          <button
                            type="button"
                            class="btn btn-outline-danger"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div v-else class="admin-empty-box">
                <div class="empty-icon">✅</div>

                <h3 class="h5 fw-bold mb-2">
                  No pending listings
                </h3>

                <p class="text-muted mb-0">
                  Pending listing verification requests will appear here.
                </p>
              </div>

              <p class="small text-muted mb-0 mt-3">
                Verify and Reject buttons are visual only in this prototype.
              </p>
            </div>

            <div class="dashboard-main-card mb-4">
              <div class="dashboard-card-header">
                <div>
                  <h2 class="h5 fw-bold mb-1">
                    Listing Status Overview
                  </h2>

                  <p class="small text-muted mb-0">
                    All sample listings from the mock data file.
                  </p>
                </div>
              </div>

              <div class="table-responsive dashboard-table-wrapper">
                <table class="table align-middle dashboard-table mb-0">
                  <thead>
                    <tr>
                      <th>Boarding House</th>
                      <th>Owner</th>
                      <th>Availability</th>
                      <th>Verification</th>
                      <th class="text-end">Admin Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr
                      v-for="listing in allListings"
                      :key="listing.id"
                    >
                      <td>
                        <strong>{{ listing.name }}</strong>
                        <div class="small text-muted">
                          {{ listing.distance_from_tpc }}
                        </div>
                      </td>

                      <td>{{ listing.owner_name }}</td>
                      <td>{{ listing.availability_status }}</td>

                      <td>
                        <span
                          class="badge rounded-pill"
                          :class="verificationBadgeClass(listing.verification_status)"
                        >
                          {{ listing.verification_status }}
                        </span>
                      </td>

                      <td class="text-end">
                        <button
                          type="button"
                          class="btn btn-ebm-outline btn-sm"
                        >
                          Review
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="dashboard-main-card mb-4">
              <div class="dashboard-card-header">
                <div>
                  <h2 class="h5 fw-bold mb-1">
                    Owner Accounts
                  </h2>

                  <p class="small text-muted mb-0">
                    Sample owner account management table.
                  </p>
                </div>
              </div>

              <div class="table-responsive dashboard-table-wrapper">
                <table class="table align-middle dashboard-table mb-0">
                  <thead>
                    <tr>
                      <th>Owner</th>
                      <th>Email</th>
                      <th>Listings</th>
                      <th>Status</th>
                      <th class="text-end">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr
                      v-for="owner in ownerAccounts"
                      :key="owner.id"
                    >
                      <td>
                        <div class="fw-semibold">
                          {{ owner.name }}
                        </div>
                        <small class="text-muted">
                          {{ owner.phone }}
                        </small>
                      </td>

                      <td>{{ owner.email }}</td>
                      <td>{{ owner.listing_count }}</td>

                      <td>
                        <span
                          class="badge rounded-pill"
                          :class="ownerStatusBadgeClass(owner.status)"
                        >
                          {{ owner.status }}
                        </span>
                      </td>

                      <td class="text-end">
                        <button
                          type="button"
                          class="btn btn-ebm-outline btn-sm"
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="dashboard-main-card">
              <div class="dashboard-card-header">
                <div>
                  <h2 class="h5 fw-bold mb-1">
                    Reservation Summary
                  </h2>

                  <p class="small text-muted mb-0">
                    Demo reservations from localStorage plus sample rows.
                  </p>
                </div>
              </div>

              <div class="table-responsive dashboard-table-wrapper">
                <table class="table align-middle dashboard-table mb-0">
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Student</th>
                      <th>Boarding House</th>
                      <th>Date Submitted</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr
                      v-for="reservation in reservations"
                      :key="reservation.id"
                    >
                      <td>
                        <strong>{{ reservation.reference_code }}</strong>
                      </td>

                      <td>
                        <div class="fw-semibold">
                          {{ reservation.full_name }}
                        </div>
                        <small class="text-muted">
                          {{ reservation.email }}
                        </small>
                      </td>

                      <td>{{ reservation.house_name }}</td>
                      <td>{{ formatDate(reservation.created_at || reservation.preferred_move_in_date) }}</td>

                      <td>
                        <span
                          class="badge rounded-pill"
                          :class="reservationBadgeClass(reservation.status)"
                        >
                          {{ reservation.status }}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="small text-muted mb-0 mt-3">
                Reservation approval and rejection are owner-side actions in the final system.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Create Owner Account Mockup Modal -->
    <div
      id="adminOwnerModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="adminOwnerModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content dashboard-modal">
          <div class="modal-header dashboard-modal-header">
            <div>
              <span class="badge badge-verified rounded-pill mb-2">
                Owner Account Mockup
              </span>

              <h2 id="adminOwnerModalLabel" class="modal-title h4 fw-bold">
                Create Owner Account
              </h2>

              <p class="text-muted mb-0">
                Visual-only form for future Laravel owner account creation.
              </p>
            </div>

            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>

          <div class="modal-body">
            <form>
              <div class="row g-3">
                <div class="col-md-6">
                  <label for="adminOwnerName" class="form-label">
                    Owner Name
                  </label>

                  <input
                    id="adminOwnerName"
                    type="text"
                    class="form-control"
                    placeholder="Enter owner full name"
                  >
                </div>

                <div class="col-md-6">
                  <label for="adminOwnerEmail" class="form-label">
                    Email Address
                  </label>

                  <input
                    id="adminOwnerEmail"
                    type="email"
                    class="form-control"
                    placeholder="owner@email.com"
                  >
                </div>

                <div class="col-md-6">
                  <label for="adminOwnerPhone" class="form-label">
                    Phone Number
                  </label>

                  <input
                    id="adminOwnerPhone"
                    type="text"
                    class="form-control"
                    placeholder="09XXXXXXXXX"
                  >
                </div>

                <div class="col-md-6">
                  <label for="adminOwnerStatus" class="form-label">
                    Account Status
                  </label>

                  <select id="adminOwnerStatus" class="form-select">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

                <div class="col-12">
                  <label for="adminOwnerNotes" class="form-label">
                    Admin Notes
                  </label>

                  <textarea
                    id="adminOwnerNotes"
                    class="form-control"
                    rows="4"
                    placeholder="Optional admin note..."
                  ></textarea>
                </div>
              </div>

              <div class="dashboard-note mt-4">
                <strong>Mockup only:</strong>
                Saving is disabled because this version has no backend or real authentication.
              </div>
            </form>
          </div>

          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-ebm-outline"
              data-bs-dismiss="modal"
            >
              Cancel
            </button>

            <button
              type="button"
              class="btn btn-ebm-primary"
            >
              Save Mock Owner
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Report Mockup Modal -->
    <div
      id="adminReportModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="adminReportModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content dashboard-modal">
          <div class="modal-header dashboard-modal-header">
            <div>
              <span class="badge badge-verified rounded-pill mb-2">
                Report Mockup
              </span>

              <h2 id="adminReportModalLabel" class="modal-title h4 fw-bold">
                System Report Preview
              </h2>

              <p class="text-muted mb-0">
                Visual summary only. Final reports will come from backend data.
              </p>
            </div>

            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>

          <div class="modal-body">
            <div class="row g-3">
              <div class="col-md-6">
                <div class="report-mini-card">
                  <span>Public Listings</span>
                  <strong>{{ approvedListingsCount }}</strong>
                </div>
              </div>

              <div class="col-md-6">
                <div class="report-mini-card">
                  <span>Pending Listings</span>
                  <strong>{{ pendingListingsCount }}</strong>
                </div>
              </div>

              <div class="col-md-6">
                <div class="report-mini-card">
                  <span>Owner Accounts</span>
                  <strong>{{ ownerAccounts.length }}</strong>
                </div>
              </div>

              <div class="col-md-6">
                <div class="report-mini-card">
                  <span>Total Reservations</span>
                  <strong>{{ reservations.length }}</strong>
                </div>
              </div>
            </div>

            <div class="dashboard-note mt-4">
              This modal is only a report layout preview. In the final system, this section
              can be connected to database-generated reports.
            </div>
          </div>

          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-ebm-outline"
              data-bs-dismiss="modal"
            >
              Close
            </button>

            <button
              type="button"
              class="btn btn-ebm-primary"
            >
              Export Mock Report
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';

import { boardingHouses } from '../data/boardingHouses';

const storageKey = 'eboardmate_reservations';
const localReservations = ref([]);

const ownerAccounts = [
  {
    id: 1,
    name: 'Maria Santos',
    email: 'maria.owner@example.com',
    phone: '09123456789',
    listing_count: 2,
    status: 'Active',
  },
  {
    id: 2,
    name: 'Jose Ramirez',
    email: 'jose.owner@example.com',
    phone: '09987654321',
    listing_count: 1,
    status: 'Active',
  },
  {
    id: 3,
    name: 'Pending Owner',
    email: 'pending.owner@example.com',
    phone: '09081234567',
    listing_count: 1,
    status: 'Inactive',
  },
];

const sampleReservations = [
  {
    id: 'admin-sample-1',
    reference_code: 'EBM-2026-000201',
    house_name: 'Green Haven Boarding House',
    full_name: 'Ana Mae Cruz',
    email: 'ana@example.com',
    preferred_move_in_date: '2026-06-05',
    status: 'Pending',
  },
  {
    id: 'admin-sample-2',
    reference_code: 'EBM-2026-000202',
    house_name: 'TPC Student Stay',
    full_name: 'Carlo Mendoza',
    email: 'carlo@example.com',
    preferred_move_in_date: '2026-06-12',
    status: 'Approved',
  },
  {
    id: 'admin-sample-3',
    reference_code: 'EBM-2026-000203',
    house_name: 'Northside Dormitory',
    full_name: 'Jenny Flores',
    email: 'jenny@example.com',
    preferred_move_in_date: '2026-06-15',
    status: 'Rejected',
  },
];

const allListings = computed(() => {
  return boardingHouses;
});

const totalListings = computed(() => {
  return allListings.value.length;
});

const approvedListingsCount = computed(() => {
  return allListings.value.filter((listing) => {
    return listing.verification_status === 'verified' || listing.verification_status === 'approved';
  }).length;
});

const pendingListings = computed(() => {
  return allListings.value.filter((listing) => {
    return listing.verification_status === 'pending';
  });
});

const pendingListingsCount = computed(() => {
  return pendingListings.value.length;
});

const rejectedListingsCount = computed(() => {
  return allListings.value.filter((listing) => {
    return listing.verification_status === 'rejected';
  }).length;
});

const availableListingsCount = computed(() => {
  return allListings.value.filter((listing) => {
    return listing.availability_status.toLowerCase() === 'available';
  }).length;
});

const fullyOccupiedCount = computed(() => {
  return allListings.value.filter((listing) => {
    return listing.availability_status.toLowerCase().includes('fully');
  }).length;
});

const reservations = computed(() => {
  return [...localReservations.value, ...sampleReservations].slice(0, 8);
});

function getStoredReservations() {
  const storedReservations = localStorage.getItem(storageKey);

  if (!storedReservations) {
    return [];
  }

  try {
    return JSON.parse(storedReservations);
  } catch (error) {
    console.error('Unable to read reservations from localStorage:', error);
    return [];
  }
}

function formatDate(dateValue) {
  if (!dateValue) {
    return 'Not specified';
  }

  return new Date(dateValue).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function verificationBadgeClass(status) {
  if (status === 'verified' || status === 'approved') {
    return 'badge-approved';
  }

  if (status === 'pending') {
    return 'badge-pending';
  }

  if (status === 'deactivated') {
    return 'badge-rejected';
  }

  return 'badge-rejected';
}

function ownerStatusBadgeClass(status) {
  if (status === 'Active') {
    return 'badge-approved';
  }

  return 'badge-rejected';
}

function reservationBadgeClass(status) {
  if (status === 'Approved') {
    return 'badge-approved';
  }

  if (status === 'Rejected') {
    return 'badge-rejected';
  }

  return 'badge-pending';
}

onMounted(() => {
  localReservations.value = getStoredReservations();
});
</script>