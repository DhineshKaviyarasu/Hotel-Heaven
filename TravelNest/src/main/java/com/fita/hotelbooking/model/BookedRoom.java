package com.fita.hotelbooking.model;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class BookedRoom {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long bookingId;
	
	@Column(name = "check_In")
	private LocalDate checkInDate;
	
	@Column(name = "check_Out")
	private LocalDate checkOutDate;
	
	@Column(name = "guest_FullName")
	private String guestFullName;
	
	@Column(name = "guest_Email")
	private String guestEmail;
	
	@Column(name = "adults")
	private int numberOfAdults;
	
	@Column(name = "children")
	private int numberOfChildren;
	
	@Column(name = "total_guest")
	private int totalGuests;
	
	@Column(name = "confirmation_Code")
	private String bookingConfirmationCode;
	
	
	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "room_id")
	private Room room;
	
	
	
	
	public void calculateTotalGuests() {
		this.totalGuests = this.numberOfAdults + this.numberOfChildren; 
	}


	


	


	


	public String getBookingConformationCode() {
		return bookingConfirmationCode;
	}


	public void setBookingConformationCode(String bookingConformationCode) {
		this.bookingConfirmationCode = bookingConformationCode;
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


	


	


	


	public Room getRoom() {
		return room;
	}


	public void setRoom(Room room) {
		this.room = room;
	}


	


	@Override
	public String toString() {
		return "BookedRoom [bookingId=" + bookingId + ", checkInDate=" + checkInDate + ", checkOutDate=" + checkOutDate
				+ ", guestFullName=" + guestFullName + ", guestEmail=" + guestEmail + ", numberOfAdults="
				+ numberOfAdults + ", numberOfChildren=" + numberOfChildren + ", totalGuests=" + totalGuests
				+ ", bookingConfirmationCode=" + bookingConfirmationCode + ", room=" + room + "]";
	}











	public int getNumberOfAdults() {
		return numberOfAdults;
	}











	public void setNumberOfAdults(int numberOfAdults) {
		this.numberOfAdults = numberOfAdults;
	}











	public int getNumberOfChildren() {
		return numberOfChildren;
	}











	public void setNumberOfChildren(int numberOfChildren) {
		this.numberOfChildren = numberOfChildren;
	}











	public int getTotalGuests() {
		return totalGuests;
	}











	public void setTotalGuests(int totalGuests) {
		this.totalGuests = totalGuests;
	}











	public BookedRoom() {
		super();
		// TODO Auto-generated constructor stub
	}
	
	
	 
	
}
