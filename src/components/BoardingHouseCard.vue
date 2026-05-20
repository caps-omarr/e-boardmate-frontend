<template>
  <article class="boarding-card h-100">
    <div class="boarding-image-wrapper">
      <img
        :src="primaryImage"
        :alt="`${house.name} photo`"
        class="boarding-image"
      >

      <div class="boarding-image-overlay"></div>

      <span class="badge badge-verified boarding-verified-badge rounded-pill">
        ✓ Verified
      </span>

      <span
        class="badge boarding-availability-badge rounded-pill"
        :class="availabilityBadgeClass"
      >
        {{ house.availability_status }}
      </span>
    </div>

    <div class="boarding-card-body">
      <div class="d-flex justify-content-between align-items-start gap-3 mb-2">
        <div>
          <h2 class="boarding-title mb-1">
            {{ house.name }}
          </h2>

          <p class="boarding-address mb-0">
            {{ house.address }}
          </p>
        </div>
      </div>

      <div class="boarding-meta-list my-3">
        <div class="boarding-meta-item">
          <span class="meta-icon">₱</span>
          <div>
            <small>Price Range</small>
            <strong>{{ house.price }}</strong>
          </div>
        </div>

        <div class="boarding-meta-item">
          <span class="meta-icon">🏠</span>
          <div>
            <small>Room Type</small>
            <strong>{{ house.room_type }}</strong>
          </div>
        </div>

        <div class="boarding-meta-item">
          <span class="meta-icon">📍</span>
          <div>
            <small>Distance</small>
            <strong>{{ house.distance_from_tpc }}</strong>
          </div>
        </div>
      </div>

      <p class="boarding-description">
        {{ shortDescription }}
      </p>

      <div class="d-flex flex-wrap gap-2 mb-4">
        <span
          v-for="amenity in limitedAmenities"
          :key="amenity"
          class="amenity-pill"
        >
          {{ amenity }}
        </span>

        <span
          v-if="remainingAmenitiesCount > 0"
          class="amenity-pill amenity-more"
        >
          +{{ remainingAmenitiesCount }} more
        </span>
      </div>

      <div class="d-flex flex-column flex-sm-row gap-2">
        <button
          type="button"
          class="btn btn-ebm-primary flex-fill"
          @click="$emit('view-details', house)"
        >
          View Details
        </button>

        <button
          type="button"
          class="btn btn-ebm-outline flex-fill"
          @click="$emit('focus-location', house)"
        >
          View on Map
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  house: {
    type: Object,
    required: true,
  },
});

defineEmits(['view-details', 'focus-location']);

const primaryImage = computed(() => {
  return props.house.images?.[0] || 'https://placehold.co/900x600?text=Boarding+House';
});

const shortDescription = computed(() => {
  if (!props.house.description) {
    return 'No description available.';
  }

  if (props.house.description.length <= 115) {
    return props.house.description;
  }

  return `${props.house.description.slice(0, 115)}...`;
});

const limitedAmenities = computed(() => {
  return props.house.amenities?.slice(0, 3) || [];
});

const remainingAmenitiesCount = computed(() => {
  const amenities = props.house.amenities || [];

  return amenities.length > 3 ? amenities.length - 3 : 0;
});

const availabilityBadgeClass = computed(() => {
  const status = props.house.availability_status?.toLowerCase() || '';

  if (status.includes('fully')) {
    return 'availability-full';
  }

  if (status.includes('few')) {
    return 'availability-few';
  }

  return 'availability-available';
});
</script>