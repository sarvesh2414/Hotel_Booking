import React, { createContext, useContext, useState } from 'react';
import { MOCK_BOOKINGS, MOCK_PAYMENTS, MOCK_EMAIL_LOGS } from '../data/mockData';

const BookingContext = createContext(null);
export const useBookings = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState(() => {
    const stored = localStorage.getItem('rr_bookings');
    return stored ? JSON.parse(stored) : MOCK_BOOKINGS;
  });
  const [payments, setPayments] = useState(() => {
    const stored = localStorage.getItem('rr_payments');
    return stored ? JSON.parse(stored) : MOCK_PAYMENTS;
  });
  const [emailLogs, setEmailLogs] = useState(() => {
    const stored = localStorage.getItem('rr_email_logs');
    return stored ? JSON.parse(stored) : MOCK_EMAIL_LOGS;
  });

  const save = (key, data) => localStorage.setItem(key, JSON.stringify(data));

  const createBooking = (data) => {
    const booking = {
      id: `bk${Date.now()}`,
      ...data,
      status: 'confirmed',
      created_at: new Date().toISOString(),
    };
    const payment = {
      id: `pay${Date.now()}`,
      booking_id: booking.id,
      amount: data.total,
      status: 'success',
      payment_method: data.paymentMethod || 'card',
      transaction_id: `TXN${Date.now()}`,
      payment_date: new Date().toISOString(),
    };
    const emailLog = {
      id: `el${Date.now()}`,
      user_id: data.userId,
      to_email: data.guestEmail,
      subject: `Booking Confirmation – ${booking.id.toUpperCase()}`,
      body: `Your booking at ${data.hotelName} has been confirmed for ${data.checkIn} to ${data.checkOut}.`,
      status: 'sent',
      type: 'booking_confirmation',
      sent_at: new Date().toISOString(),
    };

    const newBookings = [booking, ...bookings];
    const newPayments = [payment, ...payments];
    const newEmailLogs = [emailLog, ...emailLogs];

    setBookings(newBookings);
    setPayments(newPayments);
    setEmailLogs(newEmailLogs);
    save('rr_bookings', newBookings);
    save('rr_payments', newPayments);
    save('rr_email_logs', newEmailLogs);

    return booking;
  };

  const cancelBooking = (id) => {
    const updatedBookings = bookings.map(b =>
      b.id === id ? { ...b, status: 'cancelled', cancelledAt: new Date().toISOString() } : b
    );
    const booking = bookings.find(b => b.id === id);
    if (booking) {
      const refundPayment = {
        id: `pay_ref_${Date.now()}`,
        booking_id: id,
        amount: booking.total,
        status: 'refunded',
        payment_method: 'original',
        transaction_id: `REFUND_${Date.now()}`,
        payment_date: new Date().toISOString(),
      };
      const cancelEmail = {
        id: `el_cancel_${Date.now()}`,
        user_id: booking.user_id,
        to_email: booking.guestEmail || '',
        subject: `Booking Cancellation – ${id.toUpperCase()}`,
        body: `Your booking (${id}) has been cancelled. Refund will be processed in 5-7 business days.`,
        status: 'sent',
        type: 'booking_cancellation',
        sent_at: new Date().toISOString(),
      };
      const newPayments = [refundPayment, ...payments];
      const newEmailLogs = [cancelEmail, ...emailLogs];
      setPayments(newPayments);
      setEmailLogs(newEmailLogs);
      save('rr_payments', newPayments);
      save('rr_email_logs', newEmailLogs);
    }
    setBookings(updatedBookings);
    save('rr_bookings', updatedBookings);
  };

  const getUserBookings = (userId) => bookings.filter(b => b.user_id === userId);
  const getBookingById = (id) => bookings.find(b => b.id === id);
  const getPaymentByBookingId = (bookingId) => payments.filter(p => p.booking_id === bookingId);

  return (
    <BookingContext.Provider value={{
      bookings, payments, emailLogs,
      createBooking, cancelBooking,
      getUserBookings, getBookingById, getPaymentByBookingId,
    }}>
      {children}
    </BookingContext.Provider>
  );
};
