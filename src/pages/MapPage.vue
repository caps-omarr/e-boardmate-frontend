<template>
  <div class="map-page">
    <section class="map-hero-section">
      <div class="container">
        <div class="row align-items-end g-4">
          <div class="col-lg-7">
            <span class="mini-label mb-3">
              📍 Boarding houses near TPC
            </span>

            <h1 class="section-title map-page-title mb-3">
              Explore verified boarding houses near Talibon Polytechnic College.
            </h1>

            <p class="section-subtitle mb-0">
              Search, filter, and view approved boarding house listings near
              Talibon Polytechnic College in San Isidro, Talibon, Bohol using
              OpenStreetMap or satellite view.
            </p>
          </div>

          <div class="col-lg-5">
            <div class="map-summary-card">
              <div>
                <small>Public Listings</small>
                <strong>{{ publicBoardingHouses.length }}</strong>
              </div>

              <div>
                <small>Showing Results</small>
                <strong>{{ filteredHouses.length }}</strong>
              </div>

              <div>
                <small>Map Center</small>
                <strong>TPC</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="map-content-section">
      <div class="container">
        <div class="map-filter-card mb-4">
          <div class="row g-3 align-items-end">
            <div class="col-lg-5">
              <label for="searchBoardingHouse" class="form-label">
                Search Boarding House
              </label>

              <input
                id="searchBoardingHouse"
                v-model.trim="searchQuery"
                type="text"
                class="form-control"
                placeholder="Search by name, address, or room type..."
              >
            </div>

            <div class="col-md-6 col-lg-3">
              <label for="availabilityFilter" class="form-label">
                Availability
              </label>

              <select
                id="availabilityFilter"
                v-model="selectedAvailability"
                class="form-select"
              >
                <option value="all">All availability</option>
                <option value="available">Available</option>
                <option value="few">Few slots left</option>
                <option value="full">Fully occupied</option>
              </select>
            </div>

            <div class="col-md-6 col-lg-3">
              <label for="priceFilter" class="form-label">
                Price Range
              </label>

              <select
                id="priceFilter"
                v-model="selectedPrice"
                class="form-select"
              >
                <option value="all">All prices</option>
                <option value="budget">Budget up to ₱3,000</option>
                <option value="standard">₱2,500 - ₱4,200</option>
                <option value="premium">Premium ₱4,200+</option>
              </select>
            </div>

            <div class="col-lg-1 d-grid">
              <button
                type="button"
                class="btn btn-ebm-outline"
                @click="resetFilters"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div class="row g-4">
          <div class="col-xl-7">
            <div class="map-shell">
              <div class="map-header">
                <div>
                  <h2 class="h5 fw-bold mb-1">
                    Interactive Location Map
                  </h2>

                  <p class="small text-muted mb-0">
                    Click a boarding house marker to reveal and highlight its card on the side panel.
                    The map is limited to the nearby TPC area only.
                  </p>
                </div>

                <span class="badge badge-verified rounded-pill">
                  TPC Area Locked
                </span>
              </div>

              <div
                ref="mapElement"
                class="map-container"
                aria-label="Interactive map showing verified boarding houses near Talibon Polytechnic College"
              ></div>

              <div class="map-footer-note">
                TPC is pinned at San Isidro, Talibon, Bohol. Users can zoom and explore nearby
                boarding houses, but cannot drag far outside the TPC boundary.
              </div>
            </div>
          </div>

          <div class="col-xl-5">
            <div class="listing-panel">
              <div class="listing-panel-header">
                <div>
                  <h2 class="h5 fw-bold mb-1">
                    Verified Boarding Houses
                  </h2>

                  <p class="small text-muted mb-0">
                    Click a map marker or card to focus on a boarding house.
                  </p>
                </div>
              </div>

              <div v-if="filteredHouses.length > 0" class="listing-scroll">
                <div
                  v-for="house in filteredHouses"
                  :key="house.id"
                  :ref="(element) => setListingCardRef(house.id, element)"
                  class="listing-card-item"
                  :class="{ 'active-listing': selectedHouseId === house.id }"
                >
                  <BoardingHouseCard
                    :house="house"
                    @view-details="showDetails"
                    @focus-location="focusLocation"
                  />
                </div>
              </div>

              <div v-else class="empty-results">
                <div class="empty-icon">🔍</div>

                <h3 class="h5 fw-bold mb-2">
                  No boarding houses found
                </h3>

                <p class="text-muted mb-3">
                  Try changing your search keyword, price range, or availability filter.
                </p>

                <button
                  type="button"
                  class="btn btn-ebm-primary"
                  @click="resetFilters"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

  <BoardingHouseDetails
    :house="selectedHouse"
    modal-id="boardingHouseDetailsModal"
    @reserve="handleReserveFromDetails"
    @focus-location="handleFocusFromDetails"
  />

  <ReservationModal
    :house="reservationHouse"
    modal-id="reservationModal"
    @reservation-created="handleReservationCreated"
  />
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { Modal } from 'bootstrap';
import L from 'leaflet';

import BoardingHouseCard from '../components/BoardingHouseCard.vue';
import BoardingHouseDetails from '../components/BoardingHouseDetails.vue';
import ReservationModal from '../components/ReservationModal.vue';

import { boardingHouses, tpcLocation, tpcMapBounds } from '../data/boardingHouses';

const mapElement = ref(null);
const mapInstance = ref(null);
const markerLayer = ref(null);

const selectedHouse = ref(null);
const selectedHouseId = ref(null);
const reservationHouse = ref(null);

const searchQuery = ref('');
const selectedAvailability = ref('all');
const selectedPrice = ref('all');

let houseMarkers = new Map();
const listingCardRefs = new Map();

const strictMapBounds = L.latLngBounds(
  [tpcMapBounds.southWest.latitude, tpcMapBounds.southWest.longitude],
  [tpcMapBounds.northEast.latitude, tpcMapBounds.northEast.longitude]
);

/*
  This padded boundary gives users enough space to zoom and drag around
  nearby boarding houses while still preventing them from going far away.
*/
const allowedMapBounds = strictMapBounds.pad(0.35);

const publicBoardingHouses = computed(() => {
  return boardingHouses.filter((house) => {
    return house.verification_status === 'verified' || house.verification_status === 'approved';
  });
});

const filteredHouses = computed(() => {
  const keyword = searchQuery.value.toLowerCase();

  return publicBoardingHouses.value.filter((house) => {
    const matchesKeyword =
      house.name.toLowerCase().includes(keyword) ||
      house.address.toLowerCase().includes(keyword) ||
      house.room_type.toLowerCase().includes(keyword);

    const matchesAvailability = checkAvailabilityFilter(house);
    const matchesPrice = checkPriceFilter(house);

    return matchesKeyword && matchesAvailability && matchesPrice;
  });
});

function checkAvailabilityFilter(house) {
  const status = house.availability_status.toLowerCase();

  if (selectedAvailability.value === 'all') {
    return true;
  }

  if (selectedAvailability.value === 'available') {
    return status === 'available';
  }

  if (selectedAvailability.value === 'few') {
    return status.includes('few');
  }

  if (selectedAvailability.value === 'full') {
    return status.includes('fully');
  }

  return true;
}

function checkPriceFilter(house) {
  if (selectedPrice.value === 'all') {
    return true;
  }

  if (selectedPrice.value === 'budget') {
    return house.max_price <= 3000;
  }

  if (selectedPrice.value === 'standard') {
    return house.min_price >= 2500 && house.max_price <= 4200;
  }

  if (selectedPrice.value === 'premium') {
    return house.max_price >= 4200;
  }

  return true;
}

function resetFilters() {
  searchQuery.value = '';
  selectedAvailability.value = 'all';
  selectedPrice.value = 'all';
  selectedHouseId.value = null;
  selectedHouse.value = null;

  if (mapInstance.value) {
    mapInstance.value.setView([tpcLocation.latitude, tpcLocation.longitude], 17);
  }
}

function setListingCardRef(houseId, element) {
  if (element) {
    listingCardRefs.set(houseId, element);
  } else {
    listingCardRefs.delete(houseId);
  }
}

async function scrollToListingCard(houseId) {
  await nextTick();

  const cardElement = listingCardRefs.get(houseId);

  if (cardElement) {
    cardElement.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  }
}

function selectHouseFromMap(house) {
  selectedHouse.value = house;
  selectedHouseId.value = house.id;
  scrollToListingCard(house.id);
}

function createHouseIcon(house) {
  const status = house.availability_status.toLowerCase();
  const isSelected = selectedHouseId.value === house.id;

  let statusClass = 'marker-available';

  if (status.includes('few')) {
    statusClass = 'marker-few';
  }

  if (status.includes('fully')) {
    statusClass = 'marker-full';
  }

  return L.divIcon({
    className: '',
    html: `
      <div class="custom-map-marker ${statusClass} ${isSelected ? 'marker-selected' : ''}">
        <span>🏠</span>
      </div>
    `,
    iconSize: [44, 44],
    iconAnchor: [22, 44],
    popupAnchor: [0, -42],
  });
}

function createTpcIcon() {
  return L.divIcon({
    className: '',
    html: `
      <div class="custom-map-marker marker-tpc">
        <span>🎓</span>
      </div>
    `,
    iconSize: [48, 48],
    iconAnchor: [24, 48],
    popupAnchor: [0, -44],
  });
}

function createPopupContent(house) {
  return `
    <div class="map-popup">
      <div class="map-popup-title">${house.name}</div>
      <div class="map-popup-address">${house.address}</div>

      <div class="map-popup-meta">
        <span>${house.price}</span>
        <span>${house.availability_status}</span>
      </div>

      <div class="map-popup-badge">✓ Verified</div>

      <button
        type="button"
        class="map-popup-button"
        data-house-id="${house.id}"
      >
        View Details
      </button>
    </div>
  `;
}

function renderMarkers() {
  if (!mapInstance.value || !markerLayer.value) {
    return;
  }

  markerLayer.value.clearLayers();
  houseMarkers = new Map();

  const tpcMarker = L.marker(
    [tpcLocation.latitude, tpcLocation.longitude],
    { icon: createTpcIcon() }
  ).bindPopup(`
    <div class="map-popup">
      <div class="map-popup-title">${tpcLocation.name}</div>
      <div class="map-popup-address">${tpcLocation.address}</div>

      <div class="map-popup-meta">
        <span>Lat: ${tpcLocation.latitude}</span>
        <span>Lng: ${tpcLocation.longitude}</span>
      </div>

      <div class="map-popup-badge">School Location</div>
    </div>
  `);

  markerLayer.value.addLayer(tpcMarker);

  filteredHouses.value.forEach((house) => {
    const marker = L.marker(
      [house.latitude, house.longitude],
      { icon: createHouseIcon(house) }
    ).bindPopup(createPopupContent(house));

    marker.on('click', () => {
      selectHouseFromMap(house);
    });

    marker.on('popupopen', () => {
      const button = document.querySelector(`[data-house-id="${house.id}"]`);

      if (button) {
        button.addEventListener('click', () => {
          selectHouseFromMap(house);
          showDetails(house);
        });
      }
    });

    markerLayer.value.addLayer(marker);
    houseMarkers.set(house.id, marker);
  });
}

function initializeMap() {
  if (!mapElement.value) {
    return;
  }

  const streetMapLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    minZoom: 16,
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  });

  const satelliteLayer = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
      minZoom: 16,
      maxZoom: 19,
      attribution: 'Tiles &copy; Esri',
    }
  );

  mapInstance.value = L.map(mapElement.value, {
    center: [tpcLocation.latitude, tpcLocation.longitude],
    zoom: 17,
    minZoom: 16,
    maxZoom: 19,
    maxBounds: allowedMapBounds,
    maxBoundsViscosity: 0.9,
    layers: [streetMapLayer],
    scrollWheelZoom: true,
    wheelDebounceTime: 80,
    wheelPxPerZoomLevel: 90,
    doubleClickZoom: true,
    dragging: true,
    touchZoom: true,
    bounceAtZoomLimits: true,
    worldCopyJump: false,
  });

  mapInstance.value.setMaxBounds(allowedMapBounds);

  const baseLayers = {
    'Street Map': streetMapLayer,
    'Satellite View': satelliteLayer,
  };

  L.control.layers(baseLayers).addTo(mapInstance.value);
  L.control.scale().addTo(mapInstance.value);

  markerLayer.value = L.layerGroup().addTo(mapInstance.value);

  renderMarkers();

  setTimeout(() => {
    mapInstance.value.invalidateSize();
  }, 250);
}

function focusLocation(house) {
  if (!mapInstance.value) {
    return;
  }

  selectedHouse.value = house;
  selectedHouseId.value = house.id;
  scrollToListingCard(house.id);

  mapInstance.value.flyTo([house.latitude, house.longitude], 18, {
    duration: 0.9,
  });

  const marker = houseMarkers.get(house.id);

  if (marker) {
    marker.openPopup();
  }
}

async function showDetails(house) {
  selectedHouse.value = house;
  selectedHouseId.value = house.id;
  scrollToListingCard(house.id);

  await nextTick();

  const modalElement = document.getElementById('boardingHouseDetailsModal');

  if (modalElement) {
    Modal.getOrCreateInstance(modalElement).show();
  }
}

async function showReservation(house) {
  reservationHouse.value = house;

  await nextTick();

  const modalElement = document.getElementById('reservationModal');

  if (modalElement) {
    Modal.getOrCreateInstance(modalElement).show();
  }
}

function handleReserveFromDetails(house) {
  const detailsModalElement = document.getElementById('boardingHouseDetailsModal');

  if (detailsModalElement) {
    Modal.getOrCreateInstance(detailsModalElement).hide();
  }

  setTimeout(() => {
    showReservation(house);
  }, 250);
}

function handleFocusFromDetails(house) {
  const detailsModalElement = document.getElementById('boardingHouseDetailsModal');

  if (detailsModalElement) {
    Modal.getOrCreateInstance(detailsModalElement).hide();
  }

  focusLocation(house);
}

function handleReservationCreated() {
  /*
    Reservation is already saved in localStorage by ReservationModal.
    This function is kept as a placeholder for future UI updates
    or Laravel API integration.
  */
}

watch(filteredHouses, () => {
  const selectedHouseStillVisible = filteredHouses.value.some((house) => {
    return house.id === selectedHouseId.value;
  });

  if (!selectedHouseStillVisible) {
    selectedHouseId.value = null;
    selectedHouse.value = null;
  }

  renderMarkers();
});

watch(selectedHouseId, () => {
  renderMarkers();
});

onMounted(() => {
  initializeMap();
});

onUnmounted(() => {
  if (mapInstance.value) {
    mapInstance.value.remove();
  }
});
</script>