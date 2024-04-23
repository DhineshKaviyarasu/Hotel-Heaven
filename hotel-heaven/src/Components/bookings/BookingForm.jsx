import React, { useEffect } from 'react'
import { useState } from 'react'
import { bookRoom, getRoomById } from '../utils/ApiFunction'
import { useNavigate, useParams } from 'react-router-dom'
import moment from "moment";
import { Form, FormControl } from 'react-bootstrap';
import { BookingSummary } from './BookingSummary';

export const BookingForm = () => {

  const [validated, setValidated] = useState(false)


  const [isSubmitted, setIsSubmitted] = useState(false)

  const [errorMessage, setErrorMessage] = useState('')

  const [roomPrice, setRoomPrice] = useState(0)

  const [booking, setBooking] = useState({
    guestFullName : "",
    guestEmail : "",
    checkInDate : "",
    checkOutDate : "",
    numberOfAdults : "",
    numberOfChildren : ""
  })

  const [roomInfo, setRoomInfo] = useState({
    photo: "",
    roomType: "",
    roomPrice: ""
  })

  const {roomId} = useParams()
  
  const navigate = useNavigate()


  const handleInputChange =(e) =>{
    const{name, value} = e.target
    setBooking({...booking, [name]: value})
    setErrorMessage("")
  }

  const getRoomPriceByRoomId = async (roomId)=>{

    try{
      const reponse = await getRoomById(roomId)
      setRoomPrice(reponse.roomPrice)
      

    }
    catch(e){
      throw new Error(e)
    }
  }

  useEffect(()=>{
    getRoomPriceByRoomId(roomId)
  },[roomId])
  

  const calculatePayment = () => {
    const checkInDate = moment(booking.checkInDate);
    const checkOutDate = moment(booking.checkOutDate);
  
    // Check if the check-out date is before the check-in date
    if (checkOutDate.isBefore(checkInDate)) {
      // Handle the case of an invalid date selection
      // For example, you can return 0 or display an error message
      return 0; // Or display an error message
    }
  
    const diffInDays = checkOutDate.diff(checkInDate, 'days');
    const price = roomPrice ? roomPrice : 0;
  
    
  
    return diffInDays * price;
  };
  

  const isGuestValid = () =>{
    const adultCount = parseInt(booking.numberOfAdults) 
   

    const childrenCount = parseInt(booking.numberOfChildren) 
    

    const totalGuests = adultCount + childrenCount

    return totalGuests >= 1 && adultCount >=1

  }

  const isCheckOutDateValid = () => {
    const checkInDate = moment(booking.checkInDate);
    const checkOutDate = moment(booking.checkOutDate);
    
    if (!checkOutDate.isValid() || !checkInDate.isValid()) {
      setErrorMessage("Please enter valid check-in and check-out dates");
      return false;
    }
    
    if (checkOutDate.isSameOrBefore(checkInDate)) {
      setErrorMessage("Check-out Date must be after Check-in Date");
      return false;
    } else {
      setErrorMessage("");
      return true;
    }
  };
  

  const handleSubmit = (e) => {
    e.preventDefault();
  
    const form = e.currentTarget;
    if (form.checkValidity() === false || !isGuestValid() || !isCheckOutDateValid()) {
      // Prevent form submission if there are validation errors or invalid guest information
      setValidated(true); // Set validated to true to display validation feedback
    } else {
      setIsSubmitted(true);
      setValidated(true); // Set validated to true to remove any validation feedback
    }
  };
  
  const handleBooking = async () => {
    try {
      const confirmationCode = await bookRoom(roomId, booking);
      setIsSubmitted(true);
      navigate("/booking-success", { state: { message: confirmationCode } });
    } catch (e) {
      // Display a generic error message to the user
      setErrorMessage("An error occurred while processing your request. Please try again later.");
      navigate("/booking-success", { state: { error: errorMessage } });
    }
  };
  
  


  return (
    <>
      <div className='container mb-5'>
        <div className='row'>
          <div
          className='col-md-7'>
            <div className='card card-body mt-5'>
              <h4 className='card card-title'>
                Reserve Room
              </h4>
              <Form noValidate validated={validated}
              onSubmit={handleSubmit}>
                <Form.Group>
                  <Form.Label htmlFor='guestFullName'>
                    Full Name:
                  </Form.Label>
                
                <FormControl
                required
                type='text' id='guestFullName'
                name="guestFullName"
                value={booking.guestFullName}
                placeholder='Enter Your fullname'
                onChange={handleInputChange}
                />
                <Form.Control.Feedback
                type='invalid'>

                  Please Enter Your fullname

                </Form.Control.Feedback>
                </Form.Group>

                <Form.Group>
                  <Form.Label htmlFor='guestEmail'>
                    Email :
                  </Form.Label>
                
                <FormControl
                required
                type='email' id='guestEmail'
                name="guestEmail"
                value={booking.guestEmail}
                placeholder='Enter Your email'
                onChange={handleInputChange}
                />
                <Form.Control.Feedback
                type='invalid'>

                  Please Enter Your email

                </Form.Control.Feedback>
                </Form.Group>

                
                <fieldset>
                  <legend style={{border: "2px"}}>
                    Lodging Period
                  </legend>
                  <div className="row">
                    <div className="col-6">
                    
                  <Form.Label htmlFor='checkInDate'>
                    Check-in date :
                  </Form.Label>
                
                <FormControl
                required
                type='date' id='checkInDate'
                name="checkInDate"
                value={booking.checkInDate}
                placeholder='Check-in date'
                onChange={handleInputChange}
                />
                <Form.Control.Feedback
                type='invalid'>

                  Please select check-in date 

                </Form.Control.Feedback>
                

                 </div>

                 <div className="col-6">
                    
                  <Form.Label htmlFor='checkOutDate'>
                    Check-out date :
                  </Form.Label>
                
                <FormControl
                required
                type='date' id='checkOutDate'
                name="checkOutDate"
                value={booking.checkOutDate}
                placeholder='Check-out date'
                onChange={handleInputChange}
                />
                <Form.Control.Feedback
                type='invalid'>

                  Please select check-out date 

                </Form.Control.Feedback>

                </div> 
                {errorMessage && <p className='text-danger error-message'>
                 {errorMessage} </p>}


                  </div>
                </fieldset>

                <fieldset style={{ border: "2px" }}>
									<legend>Number of Guest</legend>
									<div className="row">
										<div className="col-6">
											<Form.Label htmlFor="numberOfAdults" className="hotel-color">
												Adults
											</Form.Label>
											<FormControl
												required
												type="number"
												id="numberOfAdults"
												name="numberOfAdults"
												value={booking.numberOfAdults}
												min={1}
												placeholder="0"
												onChange={handleInputChange}
											/>
											<Form.Control.Feedback type="invalid">
												Please select at least 1 adult.
											</Form.Control.Feedback>
										</div>
										<div className="col-6">
											<Form.Label htmlFor="numberOfChildren" className="hotel-color">
												Children
											</Form.Label>
											<FormControl
												required
												type="number"
												id="numberOfChildren"
												name="numberOfChildren"
												value={booking.numberOfChildren}
												placeholder="0"
												min={0}
												onChange={handleInputChange}
											/>
											<Form.Control.Feedback type="invalid">
												Select 0 if no children
											</Form.Control.Feedback>
										</div>
									</div>
								</fieldset>

                <div className='form-group mt-2 mb-2'>
                  <button 
                  className='btn btn-hotel'
                  type='submit'>
                    Continue
                  </button>

                </div>
              </Form>

            </div>
          </div>
          <div className='col-md-4'>
            {isSubmitted && (
              <BookingSummary 
              booking={booking}
              payment={calculatePayment()}
              isFormValid={validated}
              onConfirm={handleBooking}/>
            )}
          </div>

        </div>

      </div>
    </>
  )
}
