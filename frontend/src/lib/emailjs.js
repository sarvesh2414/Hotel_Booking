import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
const EMAILJS_TEMPLATE_CONFIRMED = import.meta.env.VITE_EMAILJS_TEMPLATE_BOOKING_CONFIRMED || '';
const EMAILJS_TEMPLATE_REJECTED = import.meta.env.VITE_EMAILJS_TEMPLATE_BOOKING_REJECTED || '';

const isConfigured = () =>
  Boolean(
    EMAILJS_SERVICE_ID &&
      EMAILJS_PUBLIC_KEY &&
      EMAILJS_TEMPLATE_CONFIRMED &&
      EMAILJS_TEMPLATE_REJECTED
  );

const getMissingConfig = () => {
  const missing = [];
  if (!EMAILJS_SERVICE_ID) missing.push('VITE_EMAILJS_SERVICE_ID');
  if (!EMAILJS_PUBLIC_KEY) missing.push('VITE_EMAILJS_PUBLIC_KEY');
  return missing;
};

const pickTemplateId = (status) => {
  const normalized = (status || '').toLowerCase();
  if (normalized === 'confirmed') return EMAILJS_TEMPLATE_CONFIRMED;
  return EMAILJS_TEMPLATE_REJECTED;
};

export async function sendBookingStatusEmail({
  toEmail,
  guestName,
  bookingId,
  hotelName,
  roomType,
  checkIn,
  checkOut,
  total,
  paymentMethod,
  status,
  reason,
}) {
  if (!toEmail) {
    return { sent: false, skipped: true, reason: 'Missing recipient email.' };
  }

  if (!isConfigured()) {
    const missingConfig = getMissingConfig();
    return {
      sent: false,
      skipped: true,
      reason: `EmailJS is not configured correctly. Missing: ${missingConfig.join(', ') || 'template ids'}.`,
    };
  }

  const templateId = pickTemplateId(status);
  const normalizedStatus = (status || '').toLowerCase();

  const templateParams = {
    to_email: toEmail,
    guest_name: guestName || 'Guest',
    booking_id: bookingId,
    hotel_name: hotelName,
    room_type: roomType,
    check_in: checkIn,
    check_out: checkOut,
    total_amount: total,
    payment_method: paymentMethod,
    booking_status: normalizedStatus,
    rejection_reason: reason || '',
    app_name: 'Royal Rooms',
  };

  if (!templateId) {
    return {
      sent: false,
      skipped: true,
      reason: `Missing template id for status: ${normalizedStatus}.`,
    };
  }

  let response;
  try {
    response = await emailjs.send(EMAILJS_SERVICE_ID, templateId, templateParams, {
      publicKey: EMAILJS_PUBLIC_KEY,
    });
  } catch (error) {
    const normalizedError = {
      status: error?.status,
      text: error?.text,
      message: error?.message || 'EmailJS send failed.',
      templateId,
      toEmail,
      statusType: normalizedStatus,
    };
    throw normalizedError;
  }

  return {
    sent: true,
    skipped: false,
    status: response?.status,
    text: response?.text,
    templateId,
    toEmail,
  };
}
