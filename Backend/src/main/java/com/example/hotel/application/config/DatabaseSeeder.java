package com.example.hotel.application.config;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.hotel.application.entity.Hotel;
import com.example.hotel.application.entity.Room;
import com.example.hotel.application.entity.User;
import com.example.hotel.application.repository.HotelRepository;
import com.example.hotel.application.repository.RoomRepository;
import com.example.hotel.application.repository.UserRepository;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final HotelRepository hotelRepository;
    private final RoomRepository roomRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public DatabaseSeeder(UserRepository userRepository, HotelRepository hotelRepository, RoomRepository roomRepository) {
        this.userRepository = userRepository;
        this.hotelRepository = hotelRepository;
        this.roomRepository = roomRepository;
    }

    @Override
    public void run(String... args) {
        seedUsers();
        seedHotelsAndRooms();
    }

    private void seedUsers() {
        seedUser("Super Admin", "admin@royalrooms.com", "admin123", "9000000001", "ADMIN");
        seedUser("Raj Kumar (Owner)", "owner@royalrooms.com", "owner123", "9000000002", "OWNER");
        seedUser("Priya Sharma", "user@royalrooms.com", "user123", "9876543210", "USER");
    }

    private void seedUser(String name, String email, String rawPassword, String phone, String role) {
        userRepository.findByEmailIgnoreCase(email).orElseGet(() -> {
            User user = new User();
            user.setName(name);
            user.setEmail(email.toLowerCase());
            user.setPasswordHash(passwordEncoder.encode(rawPassword));
            user.setPhone(phone);
            user.setRole(role);
            user.setCreatedAt(LocalDateTime.now());
            user.setLastLoginAt(LocalDateTime.now());
            return userRepository.save(user);
        });
    }

    private void seedHotelsAndRooms() {
        seedHotelWithRooms(
                "The Grand Maharaja Palace",
                "Mumbai",
                "An iconic luxury hotel overlooking the Arabian Sea.",
                List.of(
                        roomSeed("Deluxe King Room", 8500.0),
                        roomSeed("Premium Suite", 15000.0),
                        roomSeed("Royal Presidential Suite", 45000.0),
                        roomSeed("Superior Twin Room", 7200.0)));

        seedHotelWithRooms(
                "Serenity Backwaters Resort",
                "Kerala",
                "A tranquil eco-luxury resort by Vembanad Lake.",
                List.of(
                        roomSeed("Lakeside Villa", 12000.0),
                        roomSeed("Pool Villa", 18500.0),
                        roomSeed("Floating Houseboat Suite", 28000.0)));

        seedHotelWithRooms(
                "Rajputana Heritage Haveli",
                "Jaipur",
                "A restored 19th-century heritage haveli.",
                List.of(
                        roomSeed("Heritage Prince Room", 6800.0),
                        roomSeed("Royal Maharaja Suite", 14000.0),
                        roomSeed("Zenana Suite", 11000.0)));

        seedHotelWithRooms(
                "Himalayas Edge Retreat",
                "Manali",
                "A mountain retreat with panoramic Himalayan views.",
                List.of(
                        roomSeed("Valley View Chalet", 5500.0),
                        roomSeed("Peak View Luxury Chalet", 8800.0),
                        roomSeed("Alpine Family Lodge", 11000.0)));

        seedHotelWithRooms(
                "Bay of Goa Sands Resort",
                "Goa",
                "A beachfront resort with private beach access.",
                List.of(
                        roomSeed("Garden View Room", 7500.0),
                        roomSeed("Sea View Deluxe", 11500.0),
                        roomSeed("Beachfront Pool Villa", 22000.0)));

        seedHotelWithRooms(
                "Cyber Hub Business Premier",
                "Delhi",
                "An executive business hotel near IGI airport.",
                List.of(
                        roomSeed("Executive Room", 4500.0),
                        roomSeed("Business Suite", 7800.0),
                        roomSeed("Club Floor Penthouse", 15000.0)));
    }

    private void seedHotelWithRooms(String name, String location, String description, List<RoomSeed> rooms) {
        Hotel hotel = hotelRepository.findByNameIgnoreCase(name).orElseGet(() -> {
            Hotel h = new Hotel();
            h.setName(name);
            h.setLocation(location);
            h.setDescription(description);
            h.setStatus("ACTIVE");
            return hotelRepository.save(h);
        });

        for (RoomSeed roomSeed : rooms) {
            if (roomRepository.existsByHotelAndRoomTypeIgnoreCase(hotel, roomSeed.roomType())) {
                continue;
            }

            Room room = new Room();
            room.setHotel(hotel);
            room.setRoomType(roomSeed.roomType());
            room.setPrice(roomSeed.price());
            room.setStatus("AVAILABLE");
            roomRepository.save(room);
        }
    }

    private static RoomSeed roomSeed(String roomType, Double price) {
        return new RoomSeed(roomType, price);
    }

    private record RoomSeed(String roomType, Double price) {
    }
}
