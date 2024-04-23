package com.fita.hotelbooking.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.fita.hotelbooking.model.Room;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long>{

	@Query("SELECT DISTINCT r.roomType FROM Room r")
	List<String> findDistinctRoomTypes();

}
