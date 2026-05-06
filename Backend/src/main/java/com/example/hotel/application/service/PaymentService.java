package com.example.hotel.application.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hotel.application.dto.PaymentRequest;
import com.example.hotel.application.entity.Booking;
import com.example.hotel.application.entity.Payment;
import com.example.hotel.application.repository.BookingRepository;
import com.example.hotel.application.repository.PaymentRepository;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private BookingRepository bookingRepository;

    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    public Payment createPayment(PaymentRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Payment request is required.");
        }

        Booking booking = bookingRepository.findById(request.bookingId())
                .orElseThrow(() -> new IllegalArgumentException("Booking not found."));

        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setAmount(request.amount());
        payment.setStatus(request.status() == null || request.status().isBlank() ? "PENDING" : request.status().trim().toUpperCase());
        payment.setPaymentMethod(request.paymentMethod());
        payment.setTransactionId(request.transactionId());
        return paymentRepository.save(payment);
    }
}
