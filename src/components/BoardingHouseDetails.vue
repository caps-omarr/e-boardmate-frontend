<template>
  <div
    class="modal fade"
    :id="modalId"
    tabindex="-1"
    :aria-labelledby="`${modalId}Label`"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
      <div class="modal-content details-modal">
        <div class="modal-header details-modal-header">
          <div>
            <span class="badge badge-verified rounded-pill mb-2">
              ✓ Verified Boarding House
            </span>

            <h1
              :id="`${modalId}Label`"
              class="modal-title details-title"
            >
              {{ house?.name || 'Boarding House Details' }}
            </h1>

            <p class="details-address mb-0">
              {{ house?.address }}
            </p>
          </div>

          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>

        <div v-if="house" class="modal-body details-modal-body">
          <div class="row g-4">
            <div class="col-lg-7">
              <div class="details-image-main mb-3">
                <img
                  :src="mainImage"
                  :alt="`${house.name} main photo`"
                >
              </div>

              <div class="row g-3">
                <div
                  v-for="(image, index) in house.images"
                  :key="image"
                  class="col-6"
                >
                  <div class="details-image-thumb">
                    <img
                      :src="image"
                      :alt="`${house.name} photo ${index + 1}`"
                    >
                  </div>
                </div>
              </div>
            </div>

            <div class="col-lg-5">
              <div class="details-info-card mb-3">
                <div class="d-flex justify-content-between align-items-start gap-3 mb-3">
                  <div>
                    <p class="details-label mb-1">Price Range</p>
                    <h2 class="details-price mb-0">
                      {{ house.price }}
                    </h2>
                  </div>

                  <span
                    class="badge rounded-pill details-status-badge"
                    :class="availabilityBadgeClass"
                  >
                    {{ house.availability_status }}
                  </span>
                </div>

                <div class="details-quick-list">
                  <div class="details-quick-item">
                    <span class="details-icon">🏠</span>
                    <div>
                      <small>Room Type</small>
                      <strong>{{ house.room_type }}</strong>
                    </div>
                  </div>

                  <div class="details-quick-item">
                    <span class="details-icon">📍</span>
                    <div>
                      <small>Distance from TPC</small>
                      <strong>{{ house.distance_from_tpc }}</strong>
                    </div>
                  </div>

                  <div class="details-quick-item">
                    <span class="details-icon">👤</span>
                    <div>
                      <small>Owner</small>
                      <strong>{{ house.owner_name || 'Not specified' }}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div class="details-info-card mb-3">
                <h3 class="details-section-heading">
                  Description
                </h3>

                <p class="details-text mb-0">
                  {{ house.description }}
                </p>
              </div>

              <div class="details-info-card mb-3">
                <h3 class="details-section-heading">
                  Amenities
                </h3>

                <div class="d-flex flex-wrap gap-2">
                  <span
                    v-for="amenity in house.amenities"
                    :key="amenity"
                    class="details-pill"
                  >
                    {{ amenity }}
                  </span>
                </div>
              </div>

              <div class="details-info-card mb-4">
                <h3 class="details-section-heading">
                  House Rules
                </h3>

                <ul class="details-rules-list mb-0">
                  <li
                    v-for="rule in house.rules"
                    :key="rule"
                  >
                    {{ rule }}
                  </li>
                </ul>
              </div>

              <div class="d-grid gap-2">
                <button
                  type="button"
                  class="btn btn-ebm-primary btn-lg"
                  :disabled="isFullyOccupied"
                  @click="$emit('reserve', house)"
                >
                  {{ isFullyOccupied ? 'Currently Fully Occupied' : 'Reserve This Boarding House' }}
                </button>

                <button
                  type="button"
                  class="btn btn-ebm-outline"
                  @click="$emit('focus-location', house)"
                >
                  View Location on Map
                </button>
              </div>

              <p class="small text-muted text-center mt-3 mb-0">
                Reservation is front-end only for now and will be saved in localStorage.
              </p>
            </div>
          </div>
        </div>

        <div v-else class="modal-body text-center py-5">
          <p class="text-muted mb-0">
            No boarding house selected.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  house: {
    type: Object,
    default: null,
  },
  modalId: {
    type: String,
    default: 'boardingHouseDetailsModal',
  },
});

defineEmits(['reserve', 'focus-location']);

const mainImage = computed(() => {
  return props.house?.images?.[0] || 'https://placehold.co/900x600?text=Boarding+House';
});

const isFullyOccupied = computed(() => {
  return props.house?.availability_status?.toLowerCase().includes('fully');
});

const availabilityBadgeClass = computed(() => {
  const status = props.house?.availability_status?.toLowerCase() || '';

  if (status.includes('fully')) {
    return 'availability-full';
  }

  if (status.includes('few')) {
    return 'availability-few';
  }

  return 'availability-available';
});
</script>

<style scoped>
.details-modal {
  border: 0;
  border-radius: 30px;
  overflow: hidden;
  background: #ffffff;
  box-shadow: var(--ebm-shadow-lg);
}

.details-modal-header {
  padding: 1.5rem;
  border-bottom: 1px solid var(--ebm-border);
  background:
    radial-gradient(circle at top left, rgba(63, 143, 104, 0.12), transparent 36%),
    linear-gradient(180deg, #ffffff, #f8fcfa);
}

.details-title {
  font-size: clamp(1.4rem, 3vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.7px;
  color: var(--ebm-text);
}

.details-address {
  color: var(--ebm-muted);
  line-height: 1.6;
}

.details-modal-body {
  padding: 1.5rem;
  background: #fbfdfc;
}

.details-image-main {
  height: 420px;
  border-radius: 26px;
  overflow: hidden;
  border: 1px solid var(--ebm-border);
  background: var(--ebm-primary-soft);
}

.details-image-main img,
.details-image-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.details-image-thumb {
  height: 150px;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--ebm-border);
  background: var(--ebm-primary-soft);
}

.details-info-card {
  padding: 1.15rem;
  background: #ffffff;
  border: 1px solid var(--ebm-border);
  border-radius: 24px;
  box-shadow: var(--ebm-shadow-sm);
}

.details-label {
  color: var(--ebm-muted);
  font-size: 0.82rem;
  font-weight: 600;
}

.details-price {
  color: var(--ebm-primary-dark);
  font-size: 1.35rem;
  font-weight: 800;
}

.details-status-badge {
  padding: 0.55rem 0.8rem;
  font-weight: 800;
}

.details-quick-list {
  display: grid;
  gap: 0.75rem;
}

.details-quick-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem;
  border-radius: 18px;
  background: #f8fcfa;
  border: 1px solid var(--ebm-border);
}

.details-icon {
  width: 40px;
  height: 40px;
  border-radius: 15px;
  background: var(--ebm-primary-soft);
  color: var(--ebm-primary-dark);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.details-quick-item small {
  display: block;
  color: var(--ebm-muted);
  font-size: 0.76rem;
  margin-bottom: 0.08rem;
}

.details-quick-item strong {
  display: block;
  color: var(--ebm-text);
  font-size: 0.92rem;
}

.details-section-heading {
  font-size: 1rem;
  font-weight: 800;
  color: var(--ebm-text);
  margin-bottom: 0.85rem;
}

.details-text {
  color: var(--ebm-muted);
  line-height: 1.75;
}

.details-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.46rem 0.75rem;
  border-radius: 999px;
  background: var(--ebm-secondary-soft);
  color: #246473;
  font-size: 0.8rem;
  font-weight: 700;
}

.details-rules-list {
  display: grid;
  gap: 0.55rem;
  padding-left: 1.1rem;
  color: var(--ebm-muted);
  line-height: 1.6;
}

@media (max-width: 767.98px) {
  .details-modal {
    border-radius: 22px;
  }

  .details-modal-header,
  .details-modal-body {
    padding: 1rem;
  }

  .details-image-main {
    height: 260px;
    border-radius: 22px;
  }

  .details-image-thumb {
    height: 110px;
  }
}
</style>