package com.fita.hotelbooking.service;

import java.util.List;

import com.fita.hotelbooking.model.BookedRoom;

public interface BookedRoomService {


	List<BookedRoom> getAllBookings();

	String saveBooking(Long roomId, BookedRoom bookingRequest);

	void cancelBooking(Long bookingId);

	BookedRoom findBookingConfirmationCode(String confirmationCode);

	List<BookedRoom> getAllBookingsByRoomId(Long roomId);

}
 