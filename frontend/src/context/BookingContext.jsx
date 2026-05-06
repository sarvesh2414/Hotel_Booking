import React, { createContext, useContext, useState, useCallback } from 'react';
import { HOTELS } from '../data/hotels';
import { api } from '../lib/api';
import { sendBookingStatusEmail } from '../lib/emailjs';

const BookingContext = createContext(null);
export const useBookings = () => useContext(BookingContext);

const normalizeStatus = (status) => {
  const value = (status || '').toLowerCase();
  if (value === 'confirmed' || value === 'cancelled') return value;
  if (value === 'success') return 'confirmed';
  return 'confirmed';
};

const nightsBetween = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 1;
  const diff = (new Date(checkOut) - new Date(checkIn)) / 86400000;
  return Math.max(1, Math.round(diff));
};

const buildTransactionId = () => `TXN${Date.now()}`;

const asNumberId = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [emailLogs, setEmailLogs] = useState([]);

  const mapPayment = useCallback((payment) => ({
    id: payment.id,
    bookingId: payment.booking?.id,
    amount: payment.amount || 0,
    status: (payment.status || '').toLowerCase(),
    paymentMethod: (payment.paymentMethod || '').toLowerCase(),
    transactionId: payment.transactionId || '',
    paymentDate: payment.paymentDate || new Date().toISOString(),
  }), []);

  const mapBooking = useCallback((apiBooking, paymentMap = new Map(), fallback = {}) => {
    const room = apiBooking.room || {};
    const hotel = room.hotel || {};
    const user = apiBooking.user || {};
    const checkIn = apiBooking.checkIn;
    const checkOut = apiBooking.checkOut;
    const nights = fallback.nights || nightsBetween(checkIn, checkOut);
    const roomPrice = fallback.roomPrice || room.price || 0;
    const subtotal = fallback.subtotal || Math.round(roomPrice * nights);
    const taxes = fallback.taxes || Math.round(subtotal * 0.12);
    const serviceFee = fallback.serviceFee ?? 500;
    const payment = paymentMap.get(apiBooking.id);
    const total = payment?.amount || fallback.total || subtotal + taxes + serviceFee;

    const staticHotel = HOTELS.find((h) => h.name.toLowerCase() === (hotel.name || '').toLowerCase());

    return {
      id: String(apiBooking.id),
      userId: user.id,
      hotelId: fallback.hotelId || staticHotel?.id || null,
      hotelName: fallback.hotelName || hotel.name || 'Royal Rooms Hotel',
      hotelLocation: fallback.hotelLocation || hotel.location || staticHotel?.location || 'India',
      hotelImage: fallback.hotelImage || staticHotel?.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=60',
      roomId: room.id,
      roomType: fallback.roomType || room.roomType || 'Room',
      roomPrice,
      checkIn,
      checkOut,
      status: normalizeStatus(apiBooking.status),
      guests: fallback.guests || 1,
      nights,
      subtotal,
      taxes,
      serviceFee,
      total,
      guestName: fallback.guestName || user.name || '',
      guestEmail: fallback.guestEmail || user.email || '',
      guestPhone: fallback.guestPhone || user.phone || '',
      specialRequests: fallback.specialRequests || '',
      paymentMethod: fallback.paymentMethod || payment?.paymentMethod || 'card',
      createdAt: apiBooking.createdAt || new Date().toISOString(),
    };
  }, [mapPayment]);

  const loadUserBookings = useCallback(async (userId) => {
    const numericUserId = asNumberId(userId);
    if (!numericUserId) {
      setBookings([]);
      return [];
    }

    const [allBookings, allPayments] = await Promise.all([
      api.getBookings(),
      api.getPayments(),
    ]);

    const paymentMap = new Map((allPayments || []).map((payment) => [payment.booking?.id, mapPayment(payment)]));
    const userBookings = (allBookings || []).filter((booking) => booking.user?.id === numericUserId);
    const mappedBookings = userBookings.map((booking) => mapBooking(booking, paymentMap));
    const mappedPayments = (allPayments || [])
      .filter((payment) => payment.booking?.user?.id === numericUserId)
      .map(mapPayment);

    setBookings(mappedBookings);
    setPayments(mappedPayments);
    return mappedBookings;
  }, [mapBooking, mapPayment]);

  const resolveRoomId = async (data) => {
    const directId = asNumberId(data.roomId);
    if (directId) return directId;

    const resolvedRoom = await api.resolveRoomByHotelAndType(data.hotelName, data.roomType);
    const resolvedId = asNumberId(resolvedRoom?.id);
    if (!resolvedId) {
      throw new Error('Unable to resolve room for selected hotel and room type.');
    }
    return resolvedId;
  };

  const createBooking = async (data) => {
    const numericUserId = asNumberId(data.userId);
    if (!numericUserId) {
      throw new Error('Please login again to continue booking.');
    }

    const roomId = await resolveRoomId(data);
    const bookingPayload = {
      userId: numericUserId,
      roomId,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      status: 'CONFIRMED',
    };

    const createdBooking = await api.createBooking(bookingPayload);

    const createdPayment = await api.createPayment({
      bookingId: createdBooking.id,
      amount: data.total,
      status: 'SUCCESS',
      paymentMethod: (data.paymentMethod || 'card').toUpperCase(),
      transactionId: buildTransactionId(),
    });

    const emailPayload = {
      userId: numericUserId,
      toEmail: data.guestEmail,
      subject: `Booking Confirmation - ${createdBooking.id}`,
      body: `Your booking at ${data.hotelName} is confirmed from ${data.checkIn} to ${data.checkOut}.`,
      status: 'SENT',
      type: 'BOOKING_CONFIRMATION',
    };

    try {
      const createdEmailLog = await api.createEmailLog(emailPayload);
      setEmailLogs((prev) => [createdEmailLog, ...prev]);
    } catch {
      // Booking and payment are persisted. Email log failures are non-blocking.
    }

    try {
      const emailResult = await sendBookingStatusEmail({
        toEmail: data.guestEmail,
        guestName: data.guestName,
        bookingId: String(createdBooking.id),
        hotelName: data.hotelName,
        roomType: data.roomType,
        checkIn: data.checkIn,
        checkOut: data.checkOut,
        total: data.total,
        paymentMethod: data.paymentMethod,
        status: 'confirmed',
      });
      if (emailResult?.skipped) {
        console.warn('[EmailJS] Booking confirmation email skipped:', emailResult.reason);
      } else {
        console.info('[EmailJS] Booking confirmation email sent:', emailResult);
      }
    } catch (err) {
      console.error('[EmailJS] Booking confirmation email failed:', err);
    }

    const paymentMap = new Map([[createdBooking.id, mapPayment(createdPayment)]]);
    const uiBooking = mapBooking(createdBooking, paymentMap, data);

    setBookings((prev) => [uiBooking, ...prev]);
    setPayments((prev) => [mapPayment(createdPayment), ...prev]);

    return uiBooking;
  };

  const cancelBooking = async (id) => {
    const updatedBookings = bookings.map((b) =>
      String(b.id) === String(id) ? { ...b, status: 'cancelled', cancelledAt: new Date().toISOString() } : b
    );
    const booking = bookings.find((b) => String(b.id) === String(id));
    const numericUserId = asNumberId(booking?.userId);
    if (booking) {
      const refundPayment = {
        id: `refund-${Date.now()}`,
        bookingId: booking.id,
        amount: booking.total,
        status: 'refunded',
        paymentMethod: 'original',
        transactionId: `REFUND${Date.now()}`,
        paymentDate: new Date().toISOString(),
      };
      const cancelEmail = {
        id: `cancel-${Date.now()}`,
        userId: booking.userId,
        toEmail: booking.guestEmail || '',
        subject: `Booking Cancellation - ${id}`,
        body: `Your booking (${id}) has been cancelled. Refund will be processed in 5-7 business days.`,
        status: 'sent',
        type: 'booking_cancellation',
        sentAt: new Date().toISOString(),
      };
      const newPayments = [refundPayment, ...payments];
      const newEmailLogs = [cancelEmail, ...emailLogs];
      setPayments(newPayments);
      setEmailLogs(newEmailLogs);

      if (numericUserId) {
        try {
          const createdEmailLog = await api.createEmailLog({
            userId: numericUserId,
            toEmail: booking.guestEmail || '',
            subject: `Booking Rejected - ${id}`,
            body: `Your booking (${id}) was rejected/cancelled. Refund will be processed in 5-7 business days.`,
            status: 'SENT',
            type: 'BOOKING_REJECTION',
          });
          setEmailLogs((prev) => [createdEmailLog, ...prev]);
        } catch {
          // Rejection email log is non-blocking.
        }
      }

      try {
        const emailResult = await sendBookingStatusEmail({
          toEmail: booking.guestEmail,
          guestName: booking.guestName,
          bookingId: String(booking.id),
          hotelName: booking.hotelName,
          roomType: booking.roomType,
          checkIn: booking.checkIn,
          checkOut: booking.checkOut,
          total: booking.total,
          paymentMethod: booking.paymentMethod,
          status: 'rejected',
          reason: 'Booking was cancelled/rejected. Refund will be processed in 5-7 business days.',
        });
        if (emailResult?.skipped) {
          console.warn('[EmailJS] Booking rejection email skipped:', emailResult.reason);
        } else {
          console.info('[EmailJS] Booking rejection email sent:', emailResult);
        }
      } catch (err) {
        console.error('[EmailJS] Booking rejection email failed:', err);
      }
    }
    setBookings(updatedBookings);
  };

  const getUserBookings = useCallback((userId) => bookings.filter((b) => String(b.userId) === String(userId)), [bookings]);

  const getBookingById = useCallback(async (id) => {
    const existing = bookings.find((b) => String(b.id) === String(id));
    if (existing) return existing;

    const allBookings = await api.getBookings();
    const allPayments = await api.getPayments();
    const paymentMap = new Map((allPayments || []).map((payment) => [payment.booking?.id, mapPayment(payment)]));
    const found = (allBookings || []).find((b) => String(b.id) === String(id));
    if (!found) return null;
    return mapBooking(found, paymentMap);
  }, [bookings, mapBooking, mapPayment]);

  const getPaymentByBookingId = useCallback((bookingId) =>
    payments.filter((p) => String(p.bookingId) === String(bookingId)), [payments]);

  return (
    <BookingContext.Provider value={{
      bookings, payments, emailLogs,
      createBooking, cancelBooking, loadUserBookings,
      getUserBookings, getBookingById, getPaymentByBookingId,
    }}>
      {children}
    </BookingContext.Provider>
  );
};
