package com.cwl.api.service;

import com.cwl.api.model.Reservation;
import com.cwl.api.model.Users;
import com.cwl.api.repository.ReservationRepo;
import com.cwl.api.repository.UserRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReservationService {
    private final ReservationRepo reservationRepo;
    private final UserRepo userRepo;

    public ReservationService(ReservationRepo reservationRepo, UserRepo userRepo) {
        this.reservationRepo = reservationRepo;
        this.userRepo = userRepo;
    }

    public List<Reservation> getReservationsByUser(Long userId) {
        return reservationRepo.findByUserId(userId);
    }

    public Reservation createReservation(Long userId, Reservation reservation) {
        Users user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));
        reservation.setUser(user);
        reservation.setStatus("Confirmée");
        return reservationRepo.save(reservation);
    }

    public void deleteReservation(Long id) {
        reservationRepo.deleteById(id);
    }
}
