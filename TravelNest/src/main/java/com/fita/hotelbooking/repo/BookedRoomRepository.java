package com.fita.hotelbooking.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.fita.hotelbooking.model.BookedRoom;

@Repository
public interface BookedRoomRepository extends JpaRepository<BookedRoom, Long> {

	
	List<BookedRoom> findBookedRoomByRoomId(Long roomId);

	BookedRoom findByBookingConfirmationCode(String confirmationCode);

}
