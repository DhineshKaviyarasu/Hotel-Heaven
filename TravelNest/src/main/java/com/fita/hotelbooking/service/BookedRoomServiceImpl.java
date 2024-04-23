package com.fita.hotelbooking.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fita.hotelbooking.exception.InvalidBookingRequestException;
import com.fita.hotelbooking.model.BookedRoom;
import com.fita.hotelbooking.model.Room;
import com.fita.hotelbooking.repo.BookedRoomRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BookedRoomServiceImpl implements BookedRoomService {

	@Autowired
	private BookedRoomRepository bookingRepo;
	
	@Autowired
	private IRoomService roomService;
	
	@Override
	public List<BookedRoom> getAllBookingsByRoomId(Long roomId) {
		
		return bookingRepo.findBookedRoomByRoomId(roomId);
	}

	@Override
	public List<BookedRoom> getAllBookings() {
		
		return bookingRepo.findAll();
	}

	@Override
	public String saveBooking(Long roomId, BookedRoom bookingRequest) {
		
		
		if(bookingRequest.getCheckOutDate().isBefore(bookingRequest.getCheckInDate() )) {
			throw new InvalidBookingRequestException("Check-in date must come before check-out date");
		}
		Room room = roomService.getRoomByRoomId(roomId).get();
		
		List<BookedRoom> existingBookings = room.getBookings();
		
		boolean roomIsAvaliable = roomIsAvaliable(bookingRequest, existingBookings);
		
		if(roomIsAvaliable) {
			//bookingRequest.seta
			bookingRequest.calculateTotalGuests();
			room.addBooking(bookingRequest);
			bookingRepo.save(bookingRequest);
			
			
		}
		else {
			throw new InvalidBookingRequestException("Sorry, This Room has been booked for the selected dates.");
		}
		return bookingRequest.getBookingConformationCode();
	}

	

	

	@Override
	public BookedRoom findBookingConfirmationCode(String confirmationCode) {
		
		return bookingRepo.findByBookingConfirmationCode(confirmationCode);
	}
	
	
	
	@Override
	public void cancelBooking(Long bookingId) {

		bookingRepo.deleteById(bookingId);
	}
	
	
	
	private boolean roomIsAvaliable(BookedRoom bookingRequest, List<BookedRoom> existingBookings) {
		
		
		return existingBookings.stream()
				.noneMatch(existingBooking ->
						bookingRequest.getCheckInDate().equals(existingBooking.getCheckInDate())
						|| bookingRequest.getCheckOutDate().isBefore(existingBooking.getCheckOutDate())
						|| (bookingRequest.getCheckInDate().isAfter(existingBooking.getCheckInDate())
							&& bookingRequest.getCheckInDate().isBefore(existingBooking.getCheckOutDate()))
						|| (bookingRequest.getCheckInDate().isBefore(existingBooking.getCheckInDate())
								
							&& bookingRequest.getCheckOutDate().equals(existingBooking.getCheckOutDate()))
						|| (bookingRequest.getCheckInDate().isBefore(existingBooking.getCheckInDate())
								
							&& bookingRequest.getCheckOutDate().isAfter(existingBooking.getCheckOutDate()))
						
						|| (bookingRequest.getCheckInDate().equals(existingBooking.getCheckOutDate())
								&& bookingRequest.getCheckOutDate().equals(existingBooking.getCheckInDate()))
						
						|| (bookingRequest.getCheckInDate().equals(existingBooking.getCheckOutDate())
							&& bookingRequest.getCheckOutDate().equals(bookingRequest.getCheckInDate())));
	}

}
