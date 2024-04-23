import React, { useEffect, useState } from 'react'
import { cancelBooking, getAllBookings } from '../utils/ApiFunction'
import {Header} from "../common/Header"
import { BookingTable } from './BookingTable'

export const Bookings = () => {
  const [bookingInfo ,setBookingInfo] = useState([])

  const [isLoading ,setIsLoading] = useState(true)
  const [errorMessage ,setErrorMessage] = useState('')

  useEffect(()=>{
    setTimeout(()=>{
     getAllBookings().then((data)=>{
      setBookingInfo(data)
      setIsLoading(false)
     }).catch((e)=>{
      setErrorMessage(e.message)
      setIsLoading(false)
     })
    },1000)
  },[])

  const handleBookingCancellation = async(bookingId)=>{
    try{
      await cancelBooking(bookingId)
      const data = await getAllBookings()
      setBookingInfo(data)
    }catch(e){
      setErrorMessage(e.message)
    }
  }

  return (
    <section className='container' style={{backgroundColor: "whitesmoke"}}>
      <Header title={"Existing Bookings"}/>
      {errorMessage && (
        <div className='text-danger'>{errorMessage}</div>
      )}
      {isLoading ? (
        <div>
          Loading Existing Bookings...
        </div>
      ):(
        <BookingTable bookingInfo={bookingInfo} handleBookingCancellation={handleBookingCancellation}/>
      )}
    </section>
  )
}
