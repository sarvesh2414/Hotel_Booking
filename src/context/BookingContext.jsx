import React, { createContext, useContext, useState, useEffect } from 'react';

const BookingContext = createContext(null);
export const useBookings = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState(() => {
    const stored = localStorage.getItem('luxe_bookings');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('luxe_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const createBooking = (data) => {
    const booking = {
      id: `BK${Date.now()}`,
      ...data,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    setBookings(prev => [booking, ...prev]);
    return booking;
  };

  const cancelBooking = (id) => {
    setBookings(prev =>
      prev.map(b => b.id === id ? { ...b, status: 'cancelled', cancelledAt: new Date().toISOString() } : b)
    );
  };

  const getUserBookings = (userId) => bookings.filter(b => b.userId === userId);

  const getBookingById = (id) => bookings.find(b => b.id === id);

  return (
    <BookingContext.Provider value={{ bookings, createBooking, cancelBooking, getUserBookings, getBookingById }}>
      {children}
    </BookingContext.Provider>
  );
};
