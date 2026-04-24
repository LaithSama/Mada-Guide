package com.cwl.api.repository;

import com.cwl.api.model.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReservationRepo extends JpaRepository<Reservation, Long> {
    public List<Reservation> findByUserId(Long userId);
}
