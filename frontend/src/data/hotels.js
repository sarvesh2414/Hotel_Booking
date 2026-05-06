export const HOTELS = [
  {
    id: 'h1',
    name: 'The Grand Maharaja Palace',
    location: 'Mumbai',
    address: '123 Marine Drive, Nariman Point, Mumbai 400021',
    description: 'An iconic luxury hotel overlooking the Arabian Sea, blending regal Mughal architecture with contemporary elegance. Experience world-class hospitality at its finest.',
    longDescription: 'The Grand Maharaja Palace stands as Mumbai\'s most prestigious address, offering an unparalleled blend of royal heritage and modern luxury. With breathtaking views of the Arabian Sea, our hotel has hosted royalty, celebrities, and discerning travelers for over 100 years. Each room is a masterpiece of design, featuring hand-crafted furnishings, silk drapes, and marble bathrooms. Our signature restaurant serves authentic Mughal cuisine alongside contemporary Indian and international fare.',
    rating: 4.9,
    reviewCount: 2847,
    priceFrom: 8500,
    category: 'Luxury',
    tags: ['Sea View', 'Heritage', 'Spa', 'Pool'],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    ],
    amenities: ['Free WiFi', 'Swimming Pool', 'Spa & Wellness', 'Rooftop Restaurant', 'Business Center', 'Valet Parking', 'Room Service 24/7', 'Concierge', 'Fitness Center', 'Bar & Lounge', 'Airport Shuttle', 'Laundry Service'],
    checkInTime: '3:00 PM',
    checkOutTime: '12:00 PM',
    rooms: [
      { id: 'r1', type: 'Deluxe King Room', price: 8500, capacity: 2, availability: 5, size: '42 sqm', view: 'Sea View', amenities: ['King Bed', 'Sea View', 'Marble Bath', 'Mini Bar', 'Smart TV', 'Bathrobe & Slippers'], image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80' },
      { id: 'r2', type: 'Premium Suite', price: 15000, capacity: 2, availability: 3, size: '85 sqm', view: 'Sea Front', amenities: ['King Bed', 'Living Room', 'Jacuzzi', 'Butler Service', 'Sea Front View', 'Dining Area'], image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80' },
      { id: 'r3', type: 'Royal Presidential Suite', price: 45000, capacity: 4, availability: 1, size: '250 sqm', view: 'Panoramic Sea', amenities: ['2 King Bedrooms', 'Private Pool', 'Dedicated Butler', 'Grand Living Room', 'Kitchen', 'Library'], image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80' },
      { id: 'r4', type: 'Superior Twin Room', price: 7200, capacity: 2, availability: 8, size: '38 sqm', view: 'City View', amenities: ['Twin Beds', 'City View', 'Rain Shower', 'Work Desk', 'Smart TV', 'Mini Bar'], image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80' },
    ],
  },
  {
    id: 'h2',
    name: 'Serenity Backwaters Resort',
    location: 'Kerala',
    address: 'Vembanad Lake Shore, Kumarakom, Kerala 686563',
    description: 'A tranquil eco-luxury resort nestled on the banks of Vembanad Lake, offering private villas, houseboat experiences, and authentic Ayurvedic wellness.',
    longDescription: 'Serenity Backwaters Resort is a sanctuary of calm amidst Kerala\'s legendary backwaters. Our eco-luxury villas are built using traditional Kerala architecture with kuttapuzha timber and natural materials, ensuring minimal environmental impact. Wake up to misty waterways, enjoy sunrise yoga sessions on your private deck, and indulge in authentic Keralan Ayurvedic treatments administered by experienced practitioners.',
    rating: 4.8,
    reviewCount: 1923,
    priceFrom: 12000,
    category: 'Resort',
    tags: ['Backwaters', 'Ayurveda', 'Eco-Luxury', 'Houseboat'],
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80',
      'https://images.unsplash.com/photo-1578774296842-c45e472b3028?w=800&q=80',
    ],
    amenities: ['Free WiFi', 'Private Lake View', 'Ayurveda Center', 'Organic Restaurant', 'Kayaking', 'Yoga Classes', 'Houseboat Cruise', 'Infinity Pool', 'Bird Watching', 'Cycling Tours', 'Cooking Classes', 'Airport Transfer'],
    checkInTime: '2:00 PM',
    checkOutTime: '11:00 AM',
    rooms: [
      { id: 'r5', type: 'Lakeside Villa', price: 12000, capacity: 2, availability: 4, size: '60 sqm', view: 'Lake View', amenities: ['King Bed', 'Private Deck', 'Lake View', 'Bathtub', 'Traditional Decor', 'Outdoor Shower'], image: 'https://images.unsplash.com/photo-1602002418082-dd4a3f3b3f7c?w=600&q=80' },
      { id: 'r6', type: 'Pool Villa', price: 18500, capacity: 2, availability: 3, size: '90 sqm', view: 'Garden & Pool', amenities: ['King Bed', 'Private Plunge Pool', 'Garden View', 'Outdoor Bathtub', 'Hammock', 'Mini Kitchen'], image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&q=80' },
      { id: 'r7', type: 'Floating Houseboat Suite', price: 28000, capacity: 4, availability: 2, size: '120 sqm', view: 'Backwater Panorama', amenities: ['2 Bedrooms', 'Full Kitchen', 'Sundeck', 'Private Mooring', 'Butler', 'Kayak Included'], image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80' },
    ],
  },
  {
    id: 'h3',
    name: 'Rajputana Heritage Haveli',
    location: 'Jaipur',
    address: 'Civil Lines, Near Rambagh Palace, Jaipur 302006',
    description: 'A meticulously restored 19th-century haveli transformed into a boutique luxury hotel, where every corner whispers tales of Rajputana royalty.',
    longDescription: 'Step into the golden era of Rajputana at our heritage haveli, a magnificent 19th-century mansion lovingly restored to its original glory. Intricate frescoes, carved jharokhas, and mosaic courtyards create an atmosphere of timeless romance. With just 24 rooms, each uniquely decorated with original antiques and local artisanal crafts, the haveli offers an intimate and deeply personal luxury experience.',
    rating: 4.7,
    reviewCount: 1456,
    priceFrom: 6800,
    category: 'Heritage',
    tags: ['Heritage', 'Palace', 'Cultural', 'Desert'],
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
      'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=800&q=80',
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80',
    ],
    amenities: ['Free WiFi', 'Rooftop Pool', 'Heritage Tours', 'Rajasthani Cuisine', 'Cultural Performances', 'Camel Safari', 'Spa', 'Cooking Classes', 'Elephant Polo', 'Vintage Car Tours', 'Art Gallery', 'Yoga'],
    checkInTime: '2:00 PM',
    checkOutTime: '12:00 PM',
    rooms: [
      { id: 'r8', type: 'Heritage Prince Room', price: 6800, capacity: 2, availability: 6, size: '35 sqm', view: 'Courtyard', amenities: ['King Bed', 'Antique Furniture', 'Courtyard View', 'Frescoed Walls', 'Ethnicware', 'Period Bath'], image: 'https://images.unsplash.com/photo-1572894773776-f0be02a9efce?w=600&q=80' },
      { id: 'r9', type: 'Royal Maharaja Suite', price: 14000, capacity: 2, availability: 2, size: '75 sqm', view: 'Garden View', amenities: ['4-Poster Bed', 'Antique Dressing Room', 'Sunken Bath', 'Private Veranda', 'Royal Decor', 'Butler'], image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=600&q=80' },
      { id: 'r10', type: 'Zenana Suite', price: 11000, capacity: 2, availability: 3, size: '55 sqm', view: 'Pool View', amenities: ['King Bed', 'Women\'s Quarter Style', 'Pool View', 'Jaali Windows', 'Hand-painted Tiles', 'Sitting Area'], image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=600&q=80' },
    ],
  },
  {
    id: 'h4',
    name: 'Himalayas Edge Retreat',
    location: 'Manali',
    address: 'Old Manali Road, Hadimba Temple Area, Manali 175131',
    description: 'A luxury mountain retreat perched at 6,500 feet, offering panoramic Himalayan views, adventure activities, and cozy alpine elegance.',
    longDescription: 'Himalayas Edge Retreat redefines mountain luxury. Perched dramatically at 6,500 feet with unobstructed views of the Kullu Valley and snow-capped Himalayan peaks, every moment here is extraordinary. The retreat blends contemporary alpine design with local Himachali warmth — think stone fireplaces, cedar wood interiors, locally woven textiles, and farm-to-table cuisine using produce sourced from our kitchen garden.',
    rating: 4.6,
    reviewCount: 987,
    priceFrom: 5500,
    category: 'Mountain',
    tags: ['Mountain View', 'Adventure', 'Snow', 'Fireplace'],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1585543805890-6051f7829f98?w=800&q=80',
      'https://images.unsplash.com/photo-1604537466158-719b1972feb8?w=800&q=80',
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80',
    ],
    amenities: ['Free WiFi', 'Mountain View', 'Fireplace Lounge', 'Ski Storage', 'Trekking Guides', 'Snow Activities', 'Hot Springs Access', 'Bonfire Area', 'Organic Café', 'Yoga & Meditation', 'Paragliding Packages', 'Mountain Biking'],
    checkInTime: '2:00 PM',
    checkOutTime: '11:00 AM',
    rooms: [
      { id: 'r11', type: 'Valley View Chalet', price: 5500, capacity: 2, availability: 7, size: '32 sqm', view: 'Valley View', amenities: ['Queen Bed', 'Valley View Balcony', 'Stone Fireplace', 'Cedar Interiors', 'Electric Blankets', 'Kettle & Snacks'], image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80' },
      { id: 'r12', type: 'Peak View Luxury Chalet', price: 8800, capacity: 2, availability: 4, size: '48 sqm', view: 'Snow Peak View', amenities: ['King Bed', 'Floor-to-Ceiling Windows', 'Fireplace', 'Private Hot Tub', 'Mountain View Deck', 'Room Service'], image: 'https://images.unsplash.com/photo-1549638441-b787d2e11f14?w=600&q=80' },
      { id: 'r13', type: 'Alpine Family Lodge', price: 11000, capacity: 4, availability: 2, size: '65 sqm', view: 'Himalayan Range', amenities: ['2 Bedrooms', 'Living Room', 'Kitchenette', 'Bunk Beds for Kids', 'Game Room', 'Private Deck'], image: 'https://images.unsplash.com/photo-1519974719765-e6559eac2575?w=600&q=80' },
    ],
  },
  {
    id: 'h5',
    name: 'Bay of Goa Sands Resort',
    location: 'Goa',
    address: 'Calangute-Baga Road, North Goa 403516',
    description: 'A beachfront paradise resort with private beach access, infinity pools, and vibrant nightlife — your ultimate Goan escape.',
    longDescription: 'Bay of Goa Sands Resort sits directly on Goa\'s most celebrated coastline, offering 300 meters of pristine private beach. With three outdoor pools, four restaurants, a beach club, and a world-class spa, the resort ensures there is never a dull moment. The architecture effortlessly merges Portuguese colonial aesthetics with modern tropical design — white-washed walls, terracotta roofs, vibrant mosaic art, and lush tropical gardens.',
    rating: 4.5,
    reviewCount: 3201,
    priceFrom: 7500,
    category: 'Beach',
    tags: ['Beachfront', 'Pool', 'Water Sports', 'Nightlife'],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80',
      'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?w=800&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    ],
    amenities: ['Private Beach', 'Infinity Pool', 'Water Sports', 'Beach Bar', '4 Restaurants', 'Spa & Wellness', 'Kids Club', 'Night Club', 'Scuba Diving', 'Parasailing', 'Beach Volleyball', 'Live Music'],
    checkInTime: '3:00 PM',
    checkOutTime: '12:00 PM',
    rooms: [
      { id: 'r14', type: 'Garden View Room', price: 7500, capacity: 2, availability: 10, size: '40 sqm', view: 'Tropical Garden', amenities: ['King Bed', 'Garden View', 'Outdoor Shower', 'Plunge Pool Access', 'Beach Kit', 'Mini Bar'], image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=600&q=80' },
      { id: 'r15', type: 'Sea View Deluxe', price: 11500, capacity: 2, availability: 6, size: '52 sqm', view: 'Arabian Sea', amenities: ['King Bed', 'Sea View Balcony', 'Hammock', 'Direct Beach Access', 'Bathtub', 'Champagne on Arrival'], image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80' },
      { id: 'r16', type: 'Beachfront Pool Villa', price: 22000, capacity: 3, availability: 3, size: '110 sqm', view: 'Direct Beachfront', amenities: ['King Bed', 'Private Pool', 'Beachfront Deck', 'Outdoor Dining', 'Butler Service', 'Kayak Included'], image: 'https://images.unsplash.com/photo-1573052905904-34ad8c27f0cc?w=600&q=80' },
    ],
  },
  {
    id: 'h6',
    name: 'Cyber Hub Business Premier',
    location: 'Delhi',
    address: 'Aerocity, IGI Airport Zone, New Delhi 110037',
    description: 'The capital\'s premier business hotel combining cutting-edge technology, seamless connectivity, and executive comfort near the international airport.',
    longDescription: 'Cyber Hub Business Premier is designed for the modern executive who demands excellence without compromise. Strategically located 5 minutes from IGI International Airport, the hotel features state-of-the-art meeting facilities, an executive lounge with panoramic city views, ultrafast 10Gbps internet, and an in-house tech concierge. Our rooms are designed as productivity pods with ergonomic workstations, smart lighting, and noise-cancellation technology.',
    rating: 4.4,
    reviewCount: 1654,
    priceFrom: 4500,
    category: 'Business',
    tags: ['Airport Hotel', 'Business', 'Executive', 'Conference'],
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
      'https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?w=800&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    ],
    amenities: ['Ultra-Fast WiFi', 'Airport Shuttle', 'Executive Lounge', 'Conference Center', '24/7 Business Center', 'Fine Dining', 'Indoor Pool', 'Fitness Center', 'Currency Exchange', 'Visa Assistance', 'Secretarial Services', 'Valet Parking'],
    checkInTime: '2:00 PM',
    checkOutTime: '12:00 PM',
    rooms: [
      { id: 'r17', type: 'Executive Room', price: 4500, capacity: 1, availability: 12, size: '30 sqm', view: 'City View', amenities: ['King Bed', 'Ergonomic Desk', 'City View', '10Gbps Wi-Fi', 'Smart TV', 'Coffee Machine'] , image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80' },
      { id: 'r18', type: 'Business Suite', price: 7800, capacity: 2, availability: 5, size: '55 sqm', view: 'Airport Tarmac', amenities: ['King Bed', 'Separate Living Room', 'Premium Work Area', 'Mini Conference Table', 'Lounge Access', 'Espresso Machine'], image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80' },
      { id: 'r19', type: 'Club Floor Penthouse', price: 15000, capacity: 2, availability: 2, size: '90 sqm', view: 'Panoramic City', amenities: ['King Bed', 'Club Lounge Access', 'Panoramic Views', 'Meeting Room', 'Complimentary Breakfast', 'Airport Transfer'], image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80' },
    ],
  },
];

export const LOCATIONS = ['All Locations', 'Mumbai', 'Kerala', 'Jaipur', 'Manali', 'Goa', 'Delhi'];
export const CATEGORIES = ['All', 'Luxury', 'Resort', 'Heritage', 'Mountain', 'Beach', 'Business'];

export const getHotelById = (id) => HOTELS.find(h => h.id === id);

export const searchHotels = ({ location, category, minPrice, maxPrice, rating, query }) => {
  return HOTELS.filter(hotel => {
    if (location && location !== 'All Locations' && hotel.location !== location) return false;
    if (category && category !== 'All' && hotel.category !== category) return false;
    if (minPrice && hotel.priceFrom < minPrice) return false;
    if (maxPrice && hotel.priceFrom > maxPrice) return false;
    if (rating && hotel.rating < rating) return false;
    if (query) {
      const q = query.toLowerCase();
      return hotel.name.toLowerCase().includes(q) || hotel.location.toLowerCase().includes(q) || hotel.description.toLowerCase().includes(q) || hotel.tags.some(t => t.toLowerCase().includes(q));
    }
    return true;
  });
};
