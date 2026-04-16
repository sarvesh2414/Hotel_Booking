const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    data = await response.json();
  } else {
    const text = await response.text();
    data = text ? { message: text } : null;
  }

  if (!response.ok) {
    throw new Error(data?.message || `Request failed with status ${response.status}`);
  }

  return data;
}

export const api = {
  signup(payload) {
    return request('/users/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  login(payload) {
    return request('/users/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getUserProfile(userId) {
    return request(`/users/${userId}`);
  },

  updateUserProfile(userId, payload) {
    return request(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  getRooms() {
    return request('/rooms');
  },

  resolveRoomByHotelAndType(hotelName, roomType) {
    const query = new URLSearchParams({ hotelName, roomType }).toString();
    return request(`/rooms/resolve?${query}`);
  },

  getBookings() {
    return request('/booking');
  },

  createBooking(payload) {
    return request('/booking/book', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getPayments() {
    return request('/payments');
  },

  createPayment(payload) {
    return request('/payments', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  createEmailLog(payload) {
    return request('/email-logs', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
