<template>
  <div class="track-page">
    <section class="track-hero-section">
      <div class="container">
        <div class="row justify-content-center text-center">
          <div class="col-lg-8">
            <span class="mini-label mb-3">
              🔎 Reservation Tracking
            </span>

            <h1 class="section-title track-title mb-3">
              Track your boarding house reservation.
            </h1>

            <p class="section-subtitle mb-0">
              Enter your reference code and email address to check the status of your
              front-end demo reservation.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="track-content-section">
      <div class="container">
        <div class="row justify-content-center g-4">
          <div class="col-lg-6">
            <div class="track-form-card">
              <div class="track-form-header mb-4">
                <h2 class="h4 fw-bold mb-2">
                  Find Reservation
                </h2>

                <p class="text-muted mb-0">
                  Use the reference code generated after submitting your reservation.
                </p>
              </div>

              <form @submit.prevent="trackReservation">
                <div
                  v-if="errorMessage"
                  class="alert alert-warning rounded-4"
                  role="alert"
                >
                  {{ errorMessage }}
                </div>

                <div class="mb-3">
                  <label for="referenceCode" class="form-label">
                    Reference Code <span class="text-danger">*</span>
                  </label>

                  <input
                    id="referenceCode"
                    v-model.trim="form.reference_code"
                    type="text"
                    class="form-control"
                    :class="{ 'is-invalid': errors.reference_code }"
                    placeholder="Example: EBM-2026-000001"
                  >

                  <div class="invalid-feedback">
                    {{ errors.reference_code }}
                  </div>
                </div>

                <div class="mb-4">
                  <label for="trackingEmail" class="form-label">
                    Email Address <span class="text-danger">*</span>
                  </label>

                  <input
                    id="trackingEmail"
                    v-model.trim="form.email"
                    type="email"
                    class="form-control"
                    :class="{ 'is-invalid': errors.email }"
                    placeholder="Enter the email used in reservation"
                  >

                  <div class="invalid-feedback">
                    {{ errors.email }}
                  </div>
                </div>

                <div class="d-flex flex-column flex-sm-row gap-2">
                  <button
                    type="submit"
                    class="btn btn-ebm-primary flex-fill"
                  >
                    Track Reservation
                  </button>

                  <button
                    type="button"
                    class="btn btn-ebm-outline flex-fill"
                    @click="resetTracking"
                  >
                    Clear
                  </button>
                </div>
              </form>

              <div class="track-note mt-4">
                <strong>Demo note:</strong>
                This page only checks reservations saved in your browser localStorage.
                In the final system, this will connect to the Laravel API.
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div v-if="foundReservation" class="reservation-result-card">
              <div class="d-flex justify-content-between align-items-start gap-3 mb-4">
                <div>
                  <span
                    class="badge rounded-pill mb-2"
                    :class="statusBadgeClass"
                  >
                    {{ foundReservation.status }}
                  </span>

                  <h2 class="h4 fw-bold mb-1">
                    Reservation Found
                  </h2>

                  <p class="text-muted mb-0">
                    Here are the details of your demo reservation.
                  </p>
                </div>

                <div class="result-icon">
                  ✓
                </div>
              </div>

              <div class="reservation-detail-list">
                <div class="reservation-detail-item">
                  <span>Reference Code</span>
                  <strong>{{ foundReservation.reference_code }}</strong>
                </div>

                <div class="reservation-detail-item">
                  <span>Boarding House</span>
                  <strong>{{ foundReservation.house_name }}</strong>
                </div>

                <div class="reservation-detail-item">
                  <span>Address</span>
                  <strong>{{ foundReservation.house_address }}</strong>
                </div>

                <div class="reservation-detail-item">
                  <span>Full Name</span>
                  <strong>{{ foundReservation.full_name }}</strong>
                </div>

                <div class="reservation-detail-item">
                  <span>Email</span>
                  <strong>{{ foundReservation.email }}</strong>
                </div>

                <div class="reservation-detail-item">
                  <span>Phone</span>
                  <strong>{{ foundReservation.phone }}</strong>
                </div>

                <div class="reservation-detail-item">
                  <span>Preferred Move-in Date</span>
                  <strong>{{ formattedMoveInDate }}</strong>
                </div>

                <div class="reservation-detail-item">
                  <span>Date Submitted</span>
                  <strong>{{ formattedCreatedDate }}</strong>
                </div>
              </div>

              <div
                v-if="foundReservation.message"
                class="reservation-message-box mt-4"
              >
                <span>Message</span>
                <p class="mb-0">
                  {{ foundReservation.message }}
                </p>
              </div>

              <div class="status-explanation mt-4">
                <h3 class="h6 fw-bold mb-2">
                  What does this status mean?
                </h3>

                <p class="mb-0">
                  {{ statusExplanation }}
                </p>
              </div>
            </div>

            <div v-else class="track-empty-card">
              <div class="empty-icon">📄</div>

              <h2 class="h4 fw-bold mb-2">
                No reservation selected yet
              </h2>

              <p class="text-muted mb-0">
                Your reservation details will appear here after you enter a valid
                reference code and email address.
              </p>
            </div>
          </div>
        </div>

        <div class="row justify-content-center mt-4">
          <div class="col-lg-12">
            <div class="track-help-card">
              <div class="row g-3 align-items-center">
                <div class="col-lg-8">
                  <h2 class="h5 fw-bold mb-2">
                    Forgot your reference code?
                  </h2>

                  <p class="text-muted mb-0">
                    Since this is a front-end-only prototype, the reference code only exists
                    in your browser after submitting a demo reservation. Try creating a new
                    reservation from the map page.
                  </p>
                </div>

                <div class="col-lg-4 text-lg-end">
                  <RouterLink to="/map" class="btn btn-ebm-primary px-4">
                    Go to Map Page
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';

const storageKey = 'eboardmate_reservations';

const form = ref({
  reference_code: '',
  email: '',
});

const errors = ref({});
const errorMessage = ref('');
const foundReservation = ref(null);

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

function validateForm() {
  const newErrors = {};

  if (!form.value.reference_code) {
    newErrors.reference_code = 'Reference code is required.';
  }

  if (!form.value.email) {
    newErrors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    newErrors.email = 'Please enter a valid email address.';
  }

  errors.value = newErrors;

  return Object.keys(newErrors).length === 0;
}

function trackReservation() {
  errorMessage.value = '';
  foundReservation.value = null;

  if (!validateForm()) {
    return;
  }

  const reservations = getStoredReservations();

  const matchedReservation = reservations.find((reservation) => {
    const sameReference =
      reservation.reference_code.toLowerCase() === form.value.reference_code.toLowerCase();

    const sameEmail =
      reservation.email.toLowerCase() === form.value.email.toLowerCase();

    return sameReference && sameEmail;
  });

  if (!matchedReservation) {
    errorMessage.value =
      'No reservation found. Please check your reference code and email address.';
    return;
  }

  foundReservation.value = matchedReservation;
}

function resetTracking() {
  form.value = {
    reference_code: '',
    email: '',
  };

  errors.value = {};
  errorMessage.value = '';
  foundReservation.value = null;
}

function formatDate(dateValue) {
  if (!dateValue) {
    return 'Not specified';
  }

  return new Date(dateValue).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

const formattedMoveInDate = computed(() => {
  return formatDate(foundReservation.value?.preferred_move_in_date);
});

const formattedCreatedDate = computed(() => {
  return formatDate(foundReservation.value?.created_at);
});

const statusBadgeClass = computed(() => {
  const status = foundReservation.value?.status || '';

  if (status === 'Approved') {
    return 'badge-approved';
  }

  if (status === 'Rejected') {
    return 'badge-rejected';
  }

  return 'badge-pending';
});

const statusExplanation = computed(() => {
  const status = foundReservation.value?.status || '';

  if (status === 'Approved') {
    return 'Your reservation has been approved in this demo data. In the final system, the owner would confirm this through their dashboard.';
  }

  if (status === 'Rejected') {
    return 'Your reservation has been rejected in this demo data. In the final system, the owner may provide a reason.';
  }

  return 'Your reservation is still pending. In the final system, the boarding house owner would review and respond to your request.';
});
</script>