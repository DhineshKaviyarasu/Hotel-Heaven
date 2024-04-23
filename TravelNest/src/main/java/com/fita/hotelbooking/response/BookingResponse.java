package com.fita.hotelbooking.response;

import java.time.LocalDate;

import jakarta.persistence.Column;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@AllArgsConstructor

@NoArgsConstructor
public class BookingResponse {
	
	private Long bookingId;
	
	
	private LocalDate checkInDate;
	
	
	private LocalDate checkOutDate;
	
	
	private String guestFullName;
	
	
	private String guestEmail;
	
	
	private int NoofAdults;
	
	
	private int NoofChildren;
	
	
	private int totalNumberofGuest;
	
	
	private String bookingConfirmationCode;
	
	private RoomResponse room;

	public BookingResponse(Long bookingId, LocalDate checkInDate, LocalDate checkOutDate,
			String bookingConfirmationCode) {
		super();
		this.bookingId = bookingId;
		this.checkInDate = checkInDate;
		this.checkOutDate = checkOutDate;
		this.bookingConfirmationCode = bookingConfirmationCode;
	}

	public BookingResponse(Long bookingId, LocalDate checkInDate, LocalDate checkOutDate, String guestFullName,
			String guestEmail, int noofAdults, int noofChildren, int totalNumberofGuest, String bookingConfirmationCode,
			RoomResponse room) {
		super();
		this.bookingId = bookingId;
		this.checkInDate = checkInDate;
		this.checkOutDate = checkOutDate;
		this.guestFullName = guestFullName;
		this.guestEmail = guestEmail;
		NoofAdults = noofAdults;
		NoofChildren = noofChildren;
		this.totalNumberofGuest = totalNumberofGuest;
		this.bookingConfirmationCode = bookingConfirmationCode;
		this.room = room;
	}
 
	public Long getBookingId() {
		return bookingId;
	}

	public void setBookingId(Long bookingId) {
		this.bookingId = bookingId;
	}

	public LocalDate getCheckInDate() {
		return checkInDate;
	}

	public void setCheckInDate(LocalDate checkInDate) {
		this.checkInDate = checkInDate;
	}

	public LocalDate getCheckOutDate() {
		return checkOutDate;
	}

	public void setCheckOutDate(LocalDate checkOutDate) {
		this.checkOutDate = checkOutDate;
	}

	public String getGuestFullName() {
		return guestFullName;
	}

	public void setGuestFullName(String guestFullName) {
		this.guestFullName = guestFullName;
	}

	public String getGuestEmail() {
		return guestEmail;
	}

	public void setGuestEmail(String guestEmail) {
		this.guestEmail = guestEmail;
	}

	public int getNoofAdults() {
		return NoofAdults;
	}

	public void setNoofAdults(int noofAdults) {
		NoofAdults = noofAdults;
	}

	public int getNoofChildren() {
		return NoofChildren;
	}

	public void setNoofChildren(int noofChildren) {
		NoofChildren = noofChildren;
	}

	public int getTotalNumberofGuest() {
		return totalNumberofGuest;
	}

	public void setTotalNumberofGuest(int totalNumberofGuest) {
		this.totalNumberofGuest = totalNumberofGuest;
	}

	public String getBookingConfirmationCode() {
		return bookingConfirmationCode;
	}

	public void setBookingConfirmationCode(String bookingConfirmationCode) {
		this.bookingConfirmationCode = bookingConfirmationCode;
	}

	public RoomResponse getRoom() {
		return room;
	}

	public void setRoom(RoomResponse room) {
		this.room = room;
	}
	
	
	
	

}
