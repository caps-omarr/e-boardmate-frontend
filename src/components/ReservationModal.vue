<template>
  <div
    ref="modalElement"
    class="modal fade"
    :id="modalId"
    tabindex="-1"
    :aria-labelledby="`${modalId}Label`"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
      <div class="modal-content reservation-modal">
        <div class="modal-header reservation-header">
          <div>
            <span class="badge badge-verified rounded-pill mb-2">
              Front-End Reservation
            </span>

            <h1
              :id="`${modalId}Label`"
              class="modal-title reservation-title"
            >
              Reserve Boarding House
            </h1>

            <p class="reservation-subtitle mb-0">
              This demo reservation will be saved temporarily in localStorage.
            </p>
          </div>

          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>

        <div class="modal-body reservation-body">
          <div v-if="house" class="selected-house-card mb-4">
            <div class="d-flex align-items-center gap-3">
              <img
                :src="house.images?.[0]"
                :alt="`${house.name} photo`"
                class="selected-house-image"
              >

              <div class="flex-grow-1">
                <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                  <h2 class="h6 fw-bold mb-0">
                    {{ house.name }}
                  </h2>

                  <span class="badge badge-verified rounded-pill">
                    ✓ Verified
                  </span>
                </div>

                <p class="small text-muted mb-1">
                  {{ house.address }}
                </p>

                <p class="small fw-semibold text-success mb-0">
                  {{ house.price }}
                </p>
              </div>
            </div>
          </div>

          <div
            v-if="successReservation"
            class="reservation-success text-center"
          >
            <div class="success-icon mb-3">
              ✓
            </div>

            <h2 class="h4 fw-bold mb-2">
              Reservation Submitted
            </h2>

            <p class="text-muted mb-3">
              Your demo reservation has been saved. Use this reference code with your email
              on the Track Reservation page.
            </p>

            <div class="reference-box mb-3">
              <small>Reference Code</small>
              <strong>{{ successReservation.reference_code }}</strong>
            </div>

            <div class="reservation-summary text-start mb-4">
              <div>
                <span>Boarding House</span>
                <strong>{{ successReservation.house_name }}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{{ successReservation.status }}</strong>
              </div>

              <div>
                <span>Email</span>
                <strong>{{ successReservation.email }}</strong>
              </div>
            </div>

            <div class="d-flex flex-column flex-sm-row justify-content-center gap-2">
              <RouterLink
                to="/track-reservation"
                class="btn btn-ebm-primary"
                data-bs-dismiss="modal"
              >
                Track Reservation
              </RouterLink>

              <button
                type="button"
                class="btn btn-ebm-outline"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>

          <form v-else @submit.prevent="submitReservation">
            <div
              v-if="duplicateError"
              class="alert alert-warning rounded-4"
              role="alert"
            >
              {{ duplicateError }}
            </div>

            <div class="row g-3">
              <div class="col-md-6">
                <label for="reservationFullName" class="form-label">
                  Full Name <span class="text-danger">*</span>
                </label>

                <input
                  id="reservationFullName"
                  v-model.trim="form.full_name"
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.full_name }"
                  placeholder="Enter your full name"
                >

                <div class="invalid-feedback">
                  {{ errors.full_name }}
                </div>
              </div>

              <div class="col-md-6">
                <label for="reservationEmail" class="form-label">
                  Email Address <span class="text-danger">*</span>
                </label>

                <input
                  id="reservationEmail"
                  v-model.trim="form.email"
                  type="email"
                  class="form-control"
                  :class="{ 'is-invalid': errors.email }"
                  placeholder="example@email.com"
                >

                <div class="invalid-feedback">
                  {{ errors.email }}
                </div>
              </div>

              <div class="col-md-6">
                <label for="reservationPhone" class="form-label">
                  Phone Number <span class="text-danger">*</span>
                </label>

                <input
                  id="reservationPhone"
                  v-model.trim="form.phone"
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.phone }"
                  placeholder="09XXXXXXXXX"
                >

                <div class="invalid-feedback">
                  {{ errors.phone }}
                </div>
              </div>

              <div class="col-md-6">
                <label for="reservationMoveInDate" class="form-label">
                  Preferred Move-in Date <span class="text-danger">*</span>
                </label>

                <input
                  id="reservationMoveInDate"
                  v-model="form.preferred_move_in_date"
                  type="date"
                  class="form-control"
                  :class="{ 'is-invalid': errors.preferred_move_in_date }"
                >

                <div class="invalid-feedback">
                  {{ errors.preferred_move_in_date }}
                </div>
              </div>

              <div class="col-12">
                <label for="reservationMessage" class="form-label">
                  Message <span class="text-muted">(Optional)</span>
                </label>

                <textarea
                  id="reservationMessage"
                  v-model.trim="form.message"
                  class="form-control"
                  rows="4"
                  placeholder="Write your message or question to the boarding house owner..."
                ></textarea>
              </div>
            </div>

            <div class="reservation-note mt-4">
              <strong>Note:</strong>
              This is a front-end-only demo. In the final system, this form will send data
              to a Laravel API.
            </div>

            <div class="d-flex flex-column flex-sm-row justify-content-end gap-2 mt-4">
              <button
                type="button"
                class="btn btn-ebm-outline"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              <button
                type="submit"
                class="btn btn-ebm-primary"
              >
                Submit Reservation
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';

const props = defineProps({
  house: {
    type: Object,
    default: null,
  },
  modalId: {
    type: String,
    default: 'reservationModal',
  },
});

const emit = defineEmits(['reservation-created']);

const modalElement = ref(null);
const successReservation = ref(null);
const duplicateError = ref('');

const form = ref({
  full_name: '',
  email: '',
  phone: '',
  preferred_move_in_date: '',
  message: '',
});

const errors = ref({});

const storageKey = 'eboardmate_reservations';

const selectedHouseId = computed(() => {
  return props.house?.id || null;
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

function saveReservations(reservations) {
  localStorage.setItem(storageKey, JSON.stringify(reservations));
}

function generateReferenceCode() {
  const year = new Date().getFullYear();
  const reservations = getStoredReservations();
  const nextNumber = reservations.length + 1;

  return `EBM-${year}-${String(nextNumber).padStart(6, '0')}`;
}

function validateForm() {
  const newErrors = {};

  if (!form.value.full_name) {
    newErrors.full_name = 'Full name is required.';
  }

  if (!form.value.email) {
    newErrors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    newErrors.email = 'Please enter a valid email address.';
  }

  if (!form.value.phone) {
    newErrors.phone = 'Phone number is required.';
  } else if (form.value.phone.length < 10) {
    newErrors.phone = 'Please enter a valid phone number.';
  }

  if (!form.value.preferred_move_in_date) {
    newErrors.preferred_move_in_date = 'Preferred move-in date is required.';
  }

  errors.value = newErrors;

  return Object.keys(newErrors).length === 0;
}

function hasDuplicateActiveReservation() {
  const reservations = getStoredReservations();

  return reservations.some((reservation) => {
    const sameHouse = reservation.house_id === selectedHouseId.value;
    const sameEmail = reservation.email.toLowerCase() === form.value.email.toLowerCase();
    const activeStatus = ['Pending', 'Approved'].includes(reservation.status);

    return sameHouse && sameEmail && activeStatus;
  });
}

function submitReservation() {
  duplicateError.value = '';

  if (!props.house) {
    duplicateError.value = 'Please select a boarding house first.';
    return;
  }

  if (!validateForm()) {
    return;
  }

  if (hasDuplicateActiveReservation()) {
    duplicateError.value =
      'You already have an active reservation for this boarding house using the same email address.';
    return;
  }

  const reservations = getStoredReservations();

  const newReservation = {
    id: Date.now(),
    reference_code: generateReferenceCode(),
    house_id: props.house.id,
    house_name: props.house.name,
    house_address: props.house.address,
    full_name: form.value.full_name,
    email: form.value.email,
    phone: form.value.phone,
    preferred_move_in_date: form.value.preferred_move_in_date,
    message: form.value.message,
    status: 'Pending',
    created_at: new Date().toISOString(),
  };

  reservations.push(newReservation);
  saveReservations(reservations);

  successReservation.value = newReservation;
  emit('reservation-created', newReservation);
}

function resetForm() {
  form.value = {
    full_name: '',
    email: '',
    phone: '',
    preferred_move_in_date: '',
    message: '',
  };

  errors.value = {};
  duplicateError.value = '';
  successReservation.value = null;
}

onMounted(() => {
  if (modalElement.value) {
    modalElement.value.addEventListener('hidden.bs.modal', resetForm);
  }
});
</script>

<style scoped>
.reservation-modal {
  border: 0;
  border-radius: 30px;
  overflow: hidden;
  background: #ffffff;
  box-shadow: var(--ebm-shadow-lg);
}

.reservation-header {
  padding: 1.5rem;
  border-bottom: 1px solid var(--ebm-border);
  background:
    radial-gradient(circle at top left, rgba(63, 143, 104, 0.12), transparent 36%),
    linear-gradient(180deg, #ffffff, #f8fcfa);
}

.reservation-title {
  font-size: clamp(1.35rem, 3vw, 1.9rem);
  font-weight: 800;
  letter-spacing: -0.7px;
  color: var(--ebm-text);
}

.reservation-subtitle {
  color: var(--ebm-muted);
  line-height: 1.6;
}

.reservation-body {
  padding: 1.5rem;
  background: #fbfdfc;
}

.selected-house-card {
  padding: 1rem;
  border: 1px solid var(--ebm-border);
  border-radius: 24px;
  background: #ffffff;
  box-shadow: var(--ebm-shadow-sm);
}

.selected-house-image {
  width: 92px;
  height: 92px;
  object-fit: cover;
  border-radius: 20px;
  border: 1px solid var(--ebm-border);
  background: var(--ebm-primary-soft);
}

.form-label {
  font-weight: 700;
  color: var(--ebm-text);
}

.reservation-note {
  padding: 1rem;
  border-radius: 20px;
  background: var(--ebm-accent-soft);
  color: #70501b;
  font-size: 0.92rem;
  line-height: 1.6;
}

.reservation-success {
  padding: 1.5rem 0.5rem;
}

.success-icon {
  width: 74px;
  height: 74px;
  margin: 0 auto;
  border-radius: 50%;
  background: var(--ebm-primary);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: 800;
  box-shadow: 0 16px 32px rgba(63, 143, 104, 0.28);
}

.reference-box {
  max-width: 360px;
  margin: 0 auto;
  padding: 1rem;
  border-radius: 22px;
  border: 1px dashed var(--ebm-primary);
  background: var(--ebm-primary-soft);
}

.reference-box small {
  display: block;
  color: var(--ebm-muted);
  font-weight: 600;
  margin-bottom: 0.2rem;
}

.reference-box strong {
  display: block;
  color: var(--ebm-primary-dark);
  font-size: 1.35rem;
  letter-spacing: 0.8px;
}

.reservation-summary {
  max-width: 460px;
  margin: 0 auto;
  border: 1px solid var(--ebm-border);
  border-radius: 22px;
  overflow: hidden;
  background: #ffffff;
}

.reservation-summary div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--ebm-border);
}

.reservation-summary div:last-child {
  border-bottom: 0;
}

.reservation-summary span {
  color: var(--ebm-muted);
  font-size: 0.9rem;
}

.reservation-summary strong {
  color: var(--ebm-text);
  text-align: right;
  font-size: 0.9rem;
}

@media (max-width: 575.98px) {
  .reservation-header,
  .reservation-body {
    padding: 1rem;
  }

  .reservation-modal {
    border-radius: 22px;
  }

  .selected-house-image {
    width: 76px;
    height: 76px;
    border-radius: 18px;
  }

  .reservation-summary div {
    flex-direction: column;
    gap: 0.25rem;
  }

  .reservation-summary strong {
    text-align: left;
  }
}
</style>