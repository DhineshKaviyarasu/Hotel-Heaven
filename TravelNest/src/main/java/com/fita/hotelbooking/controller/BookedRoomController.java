package com.fita.hotelbooking.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fita.hotelbooking.exception.InvalidBookingRequestException;
import com.fita.hotelbooking.exception.ResourceNotFoundException;
import com.fita.hotelbooking.model.BookedRoom;
import com.fita.hotelbooking.model.Room;
import com.fita.hotelbooking.response.BookingResponse;
import com.fita.hotelbooking.response.RoomResponse;
import com.fita.hotelbooking.service.BookedRoomService;
import com.fita.hotelbooking.service.IRoomService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("http://localhost:5173")
@RestController
@RequiredArgsConstructor
@RequestMapping("/bookings")
public class BookedRoomController {
	@Autowired
	private BookedRoomService bookingService;
	
	@Autowired
	private IRoomService roomService;
	
	@GetMapping("/all-bookings")
	public ResponseEntity<List<BookingResponse>> getAllBookings(){
		List<BookedRoom> bookings = bookingService.getAllBookings();
	
		List<BookingResponse> bookingResponses = new ArrayList<>();
		
		for(BookedRoom booking : bookings) {
			BookingResponse bookingResponse = getBookingResponse(booking);
			bookingResponses.add(bookingResponse);
	
		}
		return ResponseEntity.ok(bookingResponses);
	}
	
	
	@GetMapping("/confirmation/{confirmationCode}")
	public ResponseEntity<?> getBookingByConfirmationCode(@PathVariable String confirmationCode){
		
		try {
			BookedRoom booking = bookingService.findBookingConfirmationCode(confirmationCode);
			BookingResponse bookingResponse = getBookingResponse(booking);
			
			return ResponseEntity.ok(bookingResponse);
			
		}
		catch(ResourceNotFoundException ex) {
			
			return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
			
		}
		
	
	}
	
	

	@PostMapping("/room/{roomId}/booking")
	public ResponseEntity<?> saveBooking(@PathVariable Long roomId,
			@RequestBody BookedRoom bookingRequest){
		
			try {
				String confirmationCode = bookingService.saveBooking(roomId, bookingRequest);
				
				return  ResponseEntity.ok("Room booked Sucessfull ! Your booking confirmation Code is :"+confirmationCode);
			}
			catch(InvalidBookingRequestException e) {
				
				return ResponseEntity.badRequest().body(e.getMessage());
			}



		}
	
	
	@DeleteMapping("/booking/{bookingId}/delete")
	public void cancelBooking(@PathVariable Long bookingId) {
		bookingService.cancelBooking(bookingId);
	}
	
	
	
	
	private BookingResponse getBookingResponse(BookedRoom booking) {
		
		Room theRoom = roomService.getRoomByRoomId(booking.getRoom().getId()).get();
		
		RoomResponse room = new RoomResponse(theRoom.getId(), 
												theRoom.getRoomType() , 
												theRoom.getRoomPrice());
		
		return new BookingResponse(booking.getBookingId(), booking.getCheckInDate(),
									booking.getCheckOutDate(),
									booking.getGuestFullName(),
									booking.getGuestEmail(),
									booking.getNumberOfAdults(),
									booking.getNumberOfChildren(),
									booking.getTotalGuests(),
									booking.getBookingConformationCode(), room);
	}

	
}
