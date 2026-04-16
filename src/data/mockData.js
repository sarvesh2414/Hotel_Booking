// ─── USERS (role: admin | owner | user) ───────────────────────────────────
export const MOCK_USERS = [
  { id: 'u1', name: 'Super Admin', email: 'admin@royalrooms.com', password: 'admin123', role: 'admin', phone: '9000000001', created_at: '2024-01-01T10:00:00Z', last_login_at: '2026-04-16T08:30:00Z' },
  { id: 'u2', name: 'Raj Kumar (Owner)', email: 'owner@royalrooms.com', password: 'owner123', role: 'owner', phone: '9000000002', created_at: '2024-01-15T09:00:00Z', last_login_at: '2026-04-15T12:00:00Z' },
  { id: 'u3', name: 'Priya Sharma', email: 'user@royalrooms.com', password: 'user123', role: 'user', phone: '9876543210', created_at: '2024-02-01T11:00:00Z', last_login_at: '2026-04-14T07:00:00Z' },
  { id: 'u4', name: 'Ananya Iyer', email: 'ananya@gmail.com', password: 'pass123', role: 'user', phone: '9123456780', created_at: '2024-03-05T08:00:00Z', last_login_at: '2026-04-10T15:00:00Z' },
  { id: 'u5', name: 'Vikram Singh', email: 'vikram@gmail.com', password: 'pass123', role: 'user', phone: '9988776655', created_at: '2024-04-10T10:00:00Z', last_login_at: '2026-04-12T09:00:00Z' },
  { id: 'u6', name: 'Meena Properties', email: 'meena@royalrooms.com', password: 'owner456', role: 'owner', phone: '9001112233', created_at: '2024-02-20T10:00:00Z', last_login_at: '2026-04-13T11:00:00Z' },
];

// ─── OWNERS ────────────────────────────────────────────────────────────────
export const MOCK_OWNERS = [
  { id: 'o1', user_id: 'u2', name: 'Raj Kumar', email: 'owner@royalrooms.com', phone: '9000000002', created_at: '2024-01-15T09:00:00Z' },
  { id: 'o2', user_id: 'u6', name: 'Meena Properties', email: 'meena@royalrooms.com', phone: '9001112233', created_at: '2024-02-20T10:00:00Z' },
];

// ─── HOTELS ────────────────────────────────────────────────────────────────
export const MOCK_HOTELS = [
  {
    id: 'h1', owner_id: 'o1', name: 'The Grand Maharaja Palace', location: 'Mumbai',
    description: 'A luxury 5-star heritage hotel blending Mughal architecture with modern amenities. Located in the heart of South Mumbai, offering panoramic sea views and world-class dining.',
    status: 'active', rating: 4.9, reviews: 312,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
    amenities: ['Free WiFi', 'Pool', 'Spa', 'Gym', 'Restaurant', 'Valet Parking', 'Bar', 'Concierge'],
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80',
    ]
  },
  {
    id: 'h2', owner_id: 'o1', name: 'Royal Sands Beach Resort', location: 'Goa',
    description: 'Beachfront resort with private access to Goa\'s finest beach. Features luxurious villas, water sports, sunset cruises, and gourmet seafood dining.',
    status: 'active', rating: 4.7, reviews: 245,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80',
    amenities: ['Beach Access', 'Free WiFi', 'Pool', 'Water Sports', 'Restaurant', 'Bar', 'Spa'],
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80',
    ]
  },
  {
    id: 'h3', owner_id: 'o2', name: 'Taj Highlands', location: 'Ooty',
    description: 'A picturesque mountain retreat in the Nilgiris. Colonial-era architecture, lush gardens, and breathtaking views over misty valleys define this timeless estate.',
    status: 'active', rating: 4.8, reviews: 189,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
    amenities: ['Free WiFi', 'Fireplace', 'Garden', 'Restaurant', 'Trekking', 'Yoga', 'Library'],
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
    ]
  },
  {
    id: 'h4', owner_id: 'o2', name: 'Imperial Gateway Suites', location: 'Delhi',
    description: 'An ultra-modern luxury hotel in Connaught Place. Business-class amenities, rooftop pool, and easy access to Delhi\'s most iconic landmarks and shopping districts.',
    status: 'active', rating: 4.6, reviews: 421,
    image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=600&q=80',
    amenities: ['Free WiFi', 'Rooftop Pool', 'Spa', 'Business Center', 'Restaurant', 'Gym', 'Airport Shuttle'],
    images: [
      'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=600&q=80',
    ]
  },
  {
    id: 'h5', owner_id: 'o1', name: 'Kerala Backwater Retreat', location: 'Kerala',
    description: 'A serene eco-resort on the tranquil Kerala backwaters. Traditional Kerala architecture, Ayurvedic spa, houseboat cruises, and authentic local cuisine.',
    status: 'active', rating: 4.9, reviews: 167,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80',
    amenities: ['Free WiFi', 'Ayurvedic Spa', 'Houseboat', 'Restaurant', 'Yoga', 'Cycling', 'Bird Watching'],
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80',
    ]
  },
];

// ─── ROOMS ─────────────────────────────────────────────────────────────────
export const MOCK_ROOMS = [
  // Hotel 1 - Grand Maharaja Palace
  { id: 'r1', hotel_id: 'h1', room_type: 'Single Room', price: 4500, status: 'available', capacity: 1, description: 'Elegant single room with city view, king bed, and modern amenities.', amenities: ['AC', 'WiFi', 'TV', 'Mini Bar', 'Room Service'] },
  { id: 'r2', hotel_id: 'h1', room_type: 'Double Room', price: 7500, status: 'available', capacity: 2, description: 'Spacious double room with sea view, premium bedding, and lounge area.', amenities: ['AC', 'WiFi', 'TV', 'Mini Bar', 'Bathtub', 'Room Service'] },
  { id: 'r3', hotel_id: 'h1', room_type: 'Luxury Room', price: 18000, status: 'available', capacity: 4, description: 'Presidential suite with panoramic ocean views, private pool, and butler service.', amenities: ['AC', 'WiFi', 'Smart TV', 'Private Pool', 'Butler', 'Jacuzzi', 'Lounge'] },
  // Hotel 2 - Royal Sands
  { id: 'r4', hotel_id: 'h2', room_type: 'Single Room', price: 3800, status: 'available', capacity: 1, description: 'Cozy beach-view single room with natural décor.', amenities: ['AC', 'WiFi', 'TV', 'Beach Access', 'Room Service'] },
  { id: 'r5', hotel_id: 'h2', room_type: 'Double Room', price: 6500, status: 'available', capacity: 2, description: 'Beachfront double villa with private patio and hammock.', amenities: ['AC', 'WiFi', 'TV', 'Patio', 'Beach Access', 'Mini Bar'] },
  { id: 'r6', hotel_id: 'h2', room_type: 'Luxury Room', price: 15000, status: 'booked', capacity: 4, description: 'Ultimate beach villa with infinity pool and private chef.', amenities: ['AC', 'WiFi', 'Smart TV', 'Infinity Pool', 'Private Chef', 'Jet Ski'] },
  // Hotel 3 - Taj Highlands
  { id: 'r7', hotel_id: 'h3', room_type: 'Single Room', price: 3200, status: 'available', capacity: 1, description: 'Cozy mountain-view room with fireplace and garden access.', amenities: ['WiFi', 'TV', 'Fireplace', 'Garden View', 'Room Service'] },
  { id: 'r8', hotel_id: 'h3', room_type: 'Double Room', price: 5800, status: 'available', capacity: 2, description: 'Colonial-style double room with valley views and antique furnishings.', amenities: ['WiFi', 'TV', 'Fireplace', 'Valley View', 'Mini Bar'] },
  { id: 'r9', hotel_id: 'h3', room_type: 'Luxury Room', price: 12500, status: 'available', capacity: 4, description: 'Heritage cottage with private garden, outdoor jacuzzi, and personal butler.', amenities: ['WiFi', 'Smart TV', 'Fireplace', 'Jacuzzi', 'Butler', 'Private Garden'] },
  // Hotel 4 - Imperial Gateway
  { id: 'r10', hotel_id: 'h4', room_type: 'Single Room', price: 5200, status: 'available', capacity: 1, description: 'Modern business room with high-speed internet and work desk.', amenities: ['AC', 'WiFi', 'TV', 'Work Desk', 'Room Service'] },
  { id: 'r11', hotel_id: 'h4', room_type: 'Double Room', price: 8500, status: 'available', capacity: 2, description: 'Executive double room with city skyline view and lounge access.', amenities: ['AC', 'WiFi', 'TV', 'Lounge Access', 'Mini Bar', 'Room Service'] },
  { id: 'r12', hotel_id: 'h4', room_type: 'Luxury Room', price: 22000, status: 'available', capacity: 4, description: 'Penthouse suite with rooftop terrace and panoramic Delhi views.', amenities: ['AC', 'WiFi', 'Smart TV', 'Rooftop Terrace', 'Jacuzzi', 'Butler', 'Bar'] },
  // Hotel 5 - Kerala
  { id: 'r13', hotel_id: 'h5', room_type: 'Single Room', price: 4000, status: 'available', capacity: 1, description: 'Traditional single cottage surrounded by nature and waterways.', amenities: ['AC', 'WiFi', 'TV', 'Balcony', 'Ayurvedic Complimentary'] },
  { id: 'r14', hotel_id: 'h5', room_type: 'Double Room', price: 7000, status: 'available', capacity: 2, description: 'Lakeside double cottage with private deck and nature views.', amenities: ['AC', 'WiFi', 'TV', 'Private Deck', 'Kayak Access', 'Ayurvedic'] },
  { id: 'r15', hotel_id: 'h5', room_type: 'Luxury Room', price: 16000, status: 'available', capacity: 4, description: 'Premium floating houseboat with full amenities and personal guide.', amenities: ['AC', 'WiFi', 'TV', 'Houseboat', 'Chef', 'Yoga', 'Fishing'] },
];

// ─── BOOKINGS ───────────────────────────────────────────────────────────────
export const MOCK_BOOKINGS = [
  { id: 'bk001', user_id: 'u3', room_id: 'r2', hotel_id: 'h1', check_in: '2026-04-10', check_out: '2026-04-13', status: 'confirmed', guests: 2, nights: 3, total: 24000, created_at: '2026-04-05T10:00:00Z' },
  { id: 'bk002', user_id: 'u4', room_id: 'r5', hotel_id: 'h2', check_in: '2026-04-20', check_out: '2026-04-23', status: 'confirmed', guests: 2, nights: 3, total: 21000, created_at: '2026-04-08T14:00:00Z' },
  { id: 'bk003', user_id: 'u5', room_id: 'r7', hotel_id: 'h3', check_in: '2026-03-15', check_out: '2026-03-18', status: 'confirmed', guests: 1, nights: 3, total: 10500, created_at: '2026-03-10T09:00:00Z' },
  { id: 'bk004', user_id: 'u3', room_id: 'r10', hotel_id: 'h4', check_in: '2026-05-01', check_out: '2026-05-03', status: 'confirmed', guests: 1, nights: 2, total: 11400, created_at: '2026-04-15T11:00:00Z' },
  { id: 'bk005', user_id: 'u4', room_id: 'r13', hotel_id: 'h5', check_in: '2026-03-01', check_out: '2026-03-05', status: 'cancelled', guests: 1, nights: 4, total: 17600, created_at: '2026-02-20T08:00:00Z' },
  { id: 'bk006', user_id: 'u5', room_id: 'r3', hotel_id: 'h1', check_in: '2026-04-25', check_out: '2026-04-28', status: 'confirmed', guests: 4, nights: 3, total: 57000, created_at: '2026-04-12T16:00:00Z' },
];

// ─── PAYMENTS ───────────────────────────────────────────────────────────────
export const MOCK_PAYMENTS = [
  { id: 'pay001', booking_id: 'bk001', amount: 24000, status: 'success', payment_method: 'card', transaction_id: 'TXN20260405001', payment_date: '2026-04-05T10:05:00Z' },
  { id: 'pay002', booking_id: 'bk002', amount: 21000, status: 'success', payment_method: 'upi', transaction_id: 'TXN20260408002', payment_date: '2026-04-08T14:10:00Z' },
  { id: 'pay003', booking_id: 'bk003', amount: 10500, status: 'success', payment_method: 'netbanking', transaction_id: 'TXN20260310003', payment_date: '2026-03-10T09:15:00Z' },
  { id: 'pay004', booking_id: 'bk004', amount: 11400, status: 'success', payment_method: 'card', transaction_id: 'TXN20260415004', payment_date: '2026-04-15T11:08:00Z' },
  { id: 'pay005', booking_id: 'bk005', amount: 17600, status: 'refunded', payment_method: 'upi', transaction_id: 'TXN20260220005', payment_date: '2026-02-20T08:12:00Z' },
  { id: 'pay006', booking_id: 'bk006', amount: 57000, status: 'success', payment_method: 'card', transaction_id: 'TXN20260412006', payment_date: '2026-04-12T16:05:00Z' },
];

// ─── EMAIL LOGS ──────────────────────────────────────────────────────────────
export const MOCK_EMAIL_LOGS = [
  { id: 'el001', user_id: 'u3', to_email: 'user@royalrooms.com', subject: 'Booking Confirmation – BK001', body: 'Your booking at The Grand Maharaja Palace has been confirmed.', status: 'sent', type: 'booking_confirmation', sent_at: '2026-04-05T10:06:00Z' },
  { id: 'el002', user_id: 'u3', to_email: 'user@royalrooms.com', subject: 'Welcome to Royal Rooms!', body: 'Thank you for registering with Royal Rooms.', status: 'sent', type: 'registration', sent_at: '2026-02-01T11:02:00Z' },
  { id: 'el003', user_id: 'u4', to_email: 'ananya@gmail.com', subject: 'Booking Confirmation – BK002', body: 'Your booking at Royal Sands Beach Resort is confirmed.', status: 'sent', type: 'booking_confirmation', sent_at: '2026-04-08T14:12:00Z' },
  { id: 'el004', user_id: 'u5', to_email: 'vikram@gmail.com', subject: 'Booking Confirmation – BK003', body: 'Your booking at Taj Highlands is confirmed.', status: 'sent', type: 'booking_confirmation', sent_at: '2026-03-10T09:16:00Z' },
  { id: 'el005', user_id: 'u4', to_email: 'ananya@gmail.com', subject: 'Booking Cancellation – BK005', body: 'Your booking has been cancelled. Refund will be processed in 5-7 days.', status: 'sent', type: 'booking_cancellation', sent_at: '2026-02-20T08:15:00Z' },
  { id: 'el006', user_id: 'u5', to_email: 'vikram@gmail.com', subject: 'Booking Confirmation – BK006', body: 'Your luxury suite at The Grand Maharaja Palace is booked.', status: 'sent', type: 'booking_confirmation', sent_at: '2026-04-12T16:06:00Z' },
  { id: 'el007', user_id: 'u3', to_email: 'user@royalrooms.com', subject: 'Booking Confirmation – BK004', body: 'Your booking at Imperial Gateway Suites is confirmed.', status: 'sent', type: 'booking_confirmation', sent_at: '2026-04-15T11:09:00Z' },
];

// ─── HELPER FUNCTIONS ────────────────────────────────────────────────────────
export const getHotelById = (id) => MOCK_HOTELS.find(h => h.id === id);
export const getRoomById = (id) => MOCK_ROOMS.find(r => r.id === id);
export const getRoomsByHotel = (hotelId) => MOCK_ROOMS.filter(r => r.hotel_id === hotelId);
export const getHotelsByOwner = (ownerId) => MOCK_HOTELS.filter(h => h.owner_id === ownerId);
export const getOwnerByUserId = (userId) => MOCK_OWNERS.find(o => o.user_id === userId);
export const getBookingsByHotelIds = (hotelIds) => MOCK_BOOKINGS.filter(b => hotelIds.includes(b.hotel_id));
export const getUserById = (id) => MOCK_USERS.find(u => u.id === id);
export const getHotelByRoomId = (roomId) => {
  const room = getRoomById(roomId);
  return room ? getHotelById(room.hotel_id) : null;
};

export const LOCATIONS = ['All Locations', 'Mumbai', 'Goa', 'Ooty', 'Delhi', 'Kerala'];
export const ROOM_TYPES = ['All Types', 'Single Room', 'Double Room', 'Luxury Room'];
