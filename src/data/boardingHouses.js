// src/data/boardingHouses.js

/*
  FRONT-END ONLY MOCK DATA

  This file temporarily stores sample boarding house data.
  Later, this can be replaced with Laravel API data.

  Important:
  - Public pages should only display listings with:
    verification_status: 'verified' or 'approved'
  - Listings with 'pending', 'rejected', or 'deactivated'
    are for owner/admin dashboard mockups only.

  TPC Location:
  Talibon Polytechnic College
  San Isidro, Talibon, Bohol, Philippines
  Latitude: 10.1322
  Longitude: 124.3182
*/

export const tpcLocation = {
  name: 'Talibon Polytechnic College',
  address: 'San Isidro, Talibon, Bohol, Philippines',
  latitude: 10.13476,
  longitude: 124.32274,
};

/*
  Map boundary near TPC.

  This will be used in MapPage.vue to prevent users from dragging
  or scrolling too far away from the Talibon Polytechnic College area.
*/
export const tpcMapBounds = {
  southWest: {
    latitude: 10.13131,
    longitude: 124.32593,
  },
  northEast: {
    latitude: 10.13749,
    longitude:124.32842,
  },
};

export const boardingHouses = [
  {
    id: 1,
    name: 'Green Haven Boarding House',
    address: 'San Isidro, Talibon, Bohol',
    latitude: 10.1328,
    longitude: 124.3187,
    price: '₱2,500 - ₱3,500/month',
    min_price: 2500,
    max_price: 3500,
    description:
      'A clean and student-friendly boarding house located near Talibon Polytechnic College in San Isidro, Talibon. Suitable for students who prefer a peaceful and accessible place to stay.',
    amenities: ['Wi-Fi', 'Study Area', 'Shared Kitchen', 'Laundry Area', 'Water Supply'],
    rules: ['No smoking', 'No loud noise after 10 PM', 'Visitors allowed only until 8 PM'],
    availability_status: 'Available',
    verification_status: 'verified',
    owner_name: 'Maria Santos',
    room_type: 'Shared Room',
    distance_from_tpc: 'Approx. 3 minutes from TPC',
    images: [
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    id: 2,
    name: 'TPC Student Stay',
    address: 'Near San Isidro Road, Talibon, Bohol',
    latitude: 10.1317,
    longitude: 124.3176,
    price: '₱2,000 - ₱3,000/month',
    min_price: 2000,
    max_price: 3000,
    description:
      'Affordable boarding house option for students looking for a simple and convenient place near Talibon Polytechnic College and nearby local establishments.',
    amenities: ['Wi-Fi', 'Electric Fan', 'Shared Bathroom', 'Common Dining Area'],
    rules: ['Observe cleanliness', 'No overnight visitors', 'Pay rent on time'],
    availability_status: 'Few Slots Left',
    verification_status: 'approved',
    owner_name: 'Jose Ramirez',
    room_type: 'Bed Space',
    distance_from_tpc: 'Approx. 5 minutes from TPC',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    id: 3,
    name: 'Casa Amihan Boarding House',
    address: 'San Isidro, Talibon, Bohol',
    latitude: 10.1334,
    longitude: 124.3191,
    price: '₱3,000 - ₱4,200/month',
    min_price: 3000,
    max_price: 4200,
    description:
      'A comfortable boarding house with basic amenities and a calm environment for students who need a better study atmosphere near TPC.',
    amenities: ['Wi-Fi', 'Private Cabinet', 'Study Table', 'Water Supply', 'Parking Area'],
    rules: ['No pets allowed', 'Keep rooms clean', 'Curfew at 10 PM'],
    availability_status: 'Available',
    verification_status: 'verified',
    owner_name: 'Lorna Villanueva',
    room_type: 'Shared Room',
    distance_from_tpc: 'Approx. 6 minutes from TPC',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    id: 4,
    name: 'Northside Dormitory',
    address: 'Near TPC Access Road, San Isidro, Talibon, Bohol',
    latitude: 10.1309,
    longitude: 124.3189,
    price: '₱1,800 - ₱2,800/month',
    min_price: 1800,
    max_price: 2800,
    description:
      'Budget-friendly dormitory-style accommodation suitable for students who prefer affordable bed space options near Talibon Polytechnic College.',
    amenities: ['Shared Bathroom', 'Common Kitchen', 'Water Supply', 'Electric Fan'],
    rules: ['No drinking alcohol', 'No gambling', 'Respect other boarders'],
    availability_status: 'Available',
    verification_status: 'approved',
    owner_name: 'Antonio Dela Cruz',
    room_type: 'Dormitory Type',
    distance_from_tpc: 'Approx. 7 minutes from TPC',
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    id: 5,
    name: 'Sunrise Student Residence',
    address: 'San Isidro Area, Talibon, Bohol',
    latitude: 10.1341,
    longitude: 124.3179,
    price: '₱3,500 - ₱5,000/month',
    min_price: 3500,
    max_price: 5000,
    description:
      'A more spacious boarding house option with a friendly environment and essential student amenities near the TPC area.',
    amenities: ['Wi-Fi', 'Air-Conditioned Room', 'Study Area', 'Laundry Area', 'Private Bathroom'],
    rules: ['No smoking', 'No loud music', 'Visitors must be logged'],
    availability_status: 'Fully Occupied',
    verification_status: 'verified',
    owner_name: 'Elena Flores',
    room_type: 'Private Room',
    distance_from_tpc: 'Approx. 8 minutes from TPC',
    images: [
      'https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
    ],
  },

  // These listings are NOT for public display.
  // They will be useful later for the owner/admin dashboard mockups.

  {
    id: 6,
    name: 'Pending Sample Boarding House',
    address: 'San Isidro, Talibon, Bohol',
    latitude: 10.1325,
    longitude: 124.3201,
    price: '₱2,200 - ₱3,200/month',
    min_price: 2200,
    max_price: 3200,
    description:
      'This is a pending sample listing for the super admin verification mockup.',
    amenities: ['Wi-Fi', 'Shared Kitchen'],
    rules: ['Observe cleanliness', 'Respect other boarders'],
    availability_status: 'Available',
    verification_status: 'pending',
    owner_name: 'Pending Owner',
    room_type: 'Shared Room',
    distance_from_tpc: 'Approx. 6 minutes from TPC',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    ],
  },
  {
    id: 7,
    name: 'Rejected Sample Listing',
    address: 'San Isidro, Talibon, Bohol',
    latitude: 10.1304,
    longitude: 124.3169,
    price: '₱2,000/month',
    min_price: 2000,
    max_price: 2000,
    description:
      'This is a rejected sample listing for admin dashboard demonstration only.',
    amenities: ['Electric Fan', 'Shared Bathroom'],
    rules: ['No loud noise'],
    availability_status: 'Available',
    verification_status: 'rejected',
    rejection_reason: 'Incomplete listing details and unclear location information.',
    owner_name: 'Sample Owner',
    room_type: 'Bed Space',
    distance_from_tpc: 'Approx. 9 minutes from TPC',
    images: [
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80',
    ],
  },
];