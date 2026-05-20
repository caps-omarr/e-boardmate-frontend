<template>
  <div class="dashboard-page owner-dashboard-page">
    <section class="dashboard-hero-section">
      <div class="container">
        <div class="row align-items-end g-4">
          <div class="col-lg-7">
            <span class="mini-label mb-3">
              🏠 Owner Dashboard Mockup
            </span>

            <h1 class="section-title dashboard-title mb-3">
              Manage boarding house listings visually.
            </h1>

            <p class="section-subtitle mb-0">
              This is a front-end-only owner dashboard preview for managing sample listings,
              viewing reservation requests, and preparing for future Laravel API integration.
            </p>
          </div>

          <div class="col-lg-5">
            <div class="dashboard-user-card">
              <div class="dashboard-avatar">
                MO
              </div>

              <div>
                <h2 class="h5 fw-bold mb-1">
                  Maria Owner
                </h2>

                <p class="text-muted mb-0">
                  Sample Boarding House Owner
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="row g-3 mt-4">
          <div class="col-6 col-lg-3">
            <div class="dashboard-stat-card">
              <span>My Listings</span>
              <strong>{{ ownerListings.length }}</strong>
            </div>
          </div>

          <div class="col-6 col-lg-3">
            <div class="dashboard-stat-card">
              <span>Reservations</span>
              <strong>{{ ownerReservations.length }}</strong>
            </div>
          </div>

          <div class="col-6 col-lg-3">
            <div class="dashboard-stat-card">
              <span>Pending</span>
              <strong>{{ pendingReservationsCount }}</strong>
            </div>
          </div>

          <div class="col-6 col-lg-3">
            <div class="dashboard-stat-card">
              <span>Available Units</span>
              <strong>{{ availableListingsCount }}</strong>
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
                Owner Quick Actions
              </h2>

              <div class="d-grid gap-2">
                <button
                  type="button"
                  class="btn btn-ebm-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#ownerListingModal"
                >
                  Add New Listing
                </button>

                <button
                  type="button"
                  class="btn btn-ebm-outline"
                  data-bs-toggle="modal"
                  data-bs-target="#ownerPhotoModal"
                >
                  Upload Photos
                </button>
              </div>

              <div class="dashboard-note mt-4">
                <strong>Front-end note:</strong>
                These buttons open mockup forms only. In the final system, owner actions
                will be connected to Laravel API endpoints.
              </div>
            </div>

            <div class="dashboard-side-card">
              <h2 class="h5 fw-bold mb-3">
                Listing Guidelines
              </h2>

              <ul class="dashboard-check-list mb-0">
                <li>Keep prices updated.</li>
                <li>Upload clear boarding house photos.</li>
                <li>Respond to reservations on time.</li>
                <li>Follow admin verification requirements.</li>
              </ul>
            </div>
          </div>

          <div class="col-xl-8">
            <div class="dashboard-main-card mb-4">
              <div class="dashboard-card-header">
                <div>
                  <h2 class="h5 fw-bold mb-1">
                    My Boarding Houses
                  </h2>

                  <p class="small text-muted mb-0">
                    Sample owner listings displayed for UI demonstration.
                  </p>
                </div>
              </div>

              <div class="row g-3">
                <div
                  v-for="listing in ownerListings"
                  :key="listing.id"
                  class="col-md-6"
                >
                  <article class="owner-listing-card">
                    <img
                      :src="listing.images?.[0]"
                      :alt="`${listing.name} photo`"
                      class="owner-listing-image"
                    >

                    <div class="owner-listing-body">
                      <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                        <div>
                          <h3 class="h6 fw-bold mb-1">
                            {{ listing.name }}
                          </h3>

                          <p class="small text-muted mb-0">
                            {{ listing.address }}
                          </p>
                        </div>

                        <span
                          class="badge rounded-pill"
                          :class="verificationBadgeClass(listing.verification_status)"
                        >
                          {{ listing.verification_status }}
                        </span>
                      </div>

                      <div class="owner-listing-meta">
                        <span>{{ listing.price }}</span>
                        <span>{{ listing.room_type }}</span>
                        <span>{{ listing.availability_status }}</span>
                      </div>

                      <div class="d-flex gap-2 mt-3">
                        <button
                          type="button"
                          class="btn btn-ebm-outline btn-sm flex-fill"
                          data-bs-toggle="modal"
                          data-bs-target="#ownerListingModal"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          class="btn btn-ebm-primary btn-sm flex-fill"
                        >
                          Preview
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>

            <div class="dashboard-main-card">
              <div class="dashboard-card-header">
                <div>
                  <h2 class="h5 fw-bold mb-1">
                    Reservation Requests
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
                      <th>Move-in Date</th>
                      <th>Status</th>
                      <th class="text-end">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr
                      v-for="reservation in ownerReservations"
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

                      <td>{{ formatDate(reservation.preferred_move_in_date) }}</td>

                      <td>
                        <span
                          class="badge rounded-pill"
                          :class="reservationBadgeClass(reservation.status)"
                        >
                          {{ reservation.status }}
                        </span>
                      </td>

                      <td class="text-end">
                        <div class="btn-group btn-group-sm">
                          <button
                            type="button"
                            class="btn btn-outline-success"
                          >
                            Approve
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

              <p class="small text-muted mb-0 mt-3">
                Approve and Reject buttons are visual only in this front-end prototype.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Add/Edit Listing Mockup Modal -->
    <div
      id="ownerListingModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="ownerListingModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content dashboard-modal">
          <div class="modal-header dashboard-modal-header">
            <div>
              <span class="badge badge-verified rounded-pill mb-2">
                Listing Form Mockup
              </span>

              <h2 id="ownerListingModalLabel" class="modal-title h4 fw-bold">
                Add or Edit Boarding House
              </h2>

              <p class="text-muted mb-0">
                Visual-only form prepared for future backend integration.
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
                  <label class="form-label" for="ownerListingName">
                    Boarding House Name
                  </label>
                  <input
                    id="ownerListingName"
                    type="text"
                    class="form-control"
                    placeholder="Enter boarding house name"
                  >
                </div>

                <div class="col-md-6">
                  <label class="form-label" for="ownerRoomType">
                    Room Type
                  </label>
                  <select id="ownerRoomType" class="form-select">
                    <option>Shared Room</option>
                    <option>Private Room</option>
                    <option>Bed Space</option>
                    <option>Dormitory Type</option>
                  </select>
                </div>

                <div class="col-12">
                  <label class="form-label" for="ownerAddress">
                    Address
                  </label>
                  <input
                    id="ownerAddress"
                    type="text"
                    class="form-control"
                    placeholder="Enter complete address"
                  >
                </div>

                <div class="col-md-6">
                  <label class="form-label" for="ownerPrice">
                    Price Range
                  </label>
                  <input
                    id="ownerPrice"
                    type="text"
                    class="form-control"
                    placeholder="Example: ₱2,500 - ₱3,500/month"
                  >
                </div>

                <div class="col-md-6">
                  <label class="form-label" for="ownerAvailability">
                    Availability
                  </label>
                  <select id="ownerAvailability" class="form-select">
                    <option>Available</option>
                    <option>Few Slots Left</option>
                    <option>Fully Occupied</option>
                  </select>
                </div>

                <div class="col-12">
                  <label class="form-label" for="ownerDescription">
                    Description
                  </label>
                  <textarea
                    id="ownerDescription"
                    class="form-control"
                    rows="4"
                    placeholder="Describe the boarding house..."
                  ></textarea>
                </div>

                <div class="col-md-6">
                  <label class="form-label" for="ownerAmenities">
                    Amenities
                  </label>
                  <textarea
                    id="ownerAmenities"
                    class="form-control"
                    rows="3"
                    placeholder="Example: Wi-Fi, Study Area, Shared Kitchen"
                  ></textarea>
                </div>

                <div class="col-md-6">
                  <label class="form-label" for="ownerRules">
                    House Rules
                  </label>
                  <textarea
                    id="ownerRules"
                    class="form-control"
                    rows="3"
                    placeholder="Example: No smoking, Curfew at 10 PM"
                  ></textarea>
                </div>
              </div>

              <div class="dashboard-note mt-4">
                <strong>Mockup only:</strong>
                Submitting is disabled because this version has no backend.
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
              Save Mock Listing
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Photo Upload Mockup Modal -->
    <div
      id="ownerPhotoModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="ownerPhotoModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-md modal-dialog-centered">
        <div class="modal-content dashboard-modal">
          <div class="modal-header dashboard-modal-header">
            <div>
              <span class="badge badge-verified rounded-pill mb-2">
                Photo Upload Mockup
              </span>

              <h2 id="ownerPhotoModalLabel" class="modal-title h4 fw-bold">
                Upload Boarding House Photos
              </h2>
            </div>

            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>

          <div class="modal-body">
            <div class="photo-upload-box">
              <div class="photo-upload-icon">📷</div>

              <h3 class="h6 fw-bold mb-2">
                Choose photos
              </h3>

              <p class="text-muted mb-3">
                JPG, PNG, or WebP only in the final system.
              </p>

              <input
                type="file"
                class="form-control"
                multiple
                accept="image/jpeg,image/png,image/webp"
              >
            </div>

            <div class="dashboard-note mt-3">
              This is a UI mockup only. File upload is not connected to storage yet.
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
              Upload Mock Photos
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

const sampleReservations = [
  {
    id: 'sample-1',
    reference_code: 'EBM-2026-000101',
    house_name: 'Green Haven Boarding House',
    house_address: 'Near Talibon Polytechnic College, Talibon, Bohol',
    full_name: 'Ana Mae Cruz',
    email: 'ana@example.com',
    phone: '09123456789',
    preferred_move_in_date: '2026-06-05',
    status: 'Pending',
  },
  {
    id: 'sample-2',
    reference_code: 'EBM-2026-000102',
    house_name: 'Casa Amihan Boarding House',
    house_address: 'San Jose, Talibon, Bohol',
    full_name: 'John Paul Reyes',
    email: 'john@example.com',
    phone: '09987654321',
    preferred_move_in_date: '2026-06-10',
    status: 'Approved',
  },
];

const ownerListings = computed(() => {
  return boardingHouses.filter((house) => {
    return ['Green Haven Boarding House', 'Casa Amihan Boarding House', 'Pending Sample Boarding House']
      .includes(house.name);
  });
});

const ownerReservations = computed(() => {
  const combinedReservations = [...localReservations.value, ...sampleReservations];

  return combinedReservations.slice(0, 6);
});

const pendingReservationsCount = computed(() => {
  return ownerReservations.value.filter((reservation) => reservation.status === 'Pending').length;
});

const availableListingsCount = computed(() => {
  return ownerListings.value.filter((listing) => {
    return listing.availability_status.toLowerCase() === 'available';
  }).length;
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