
import React from 'react'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "/node_modules/bootstrap/dist/js/bootstrap.min.js"
import { AddRoom } from './Components/room/AddRoom'
import { ExistingRooms } from './Components/room/ExistingRooms'
import {Home} from "./Components/home/Home"

import { BrowserRouter as Router,Route,Routes } from 'react-router-dom'
import { EditRoom } from './Components/room/EditRoom'
import { NavBar } from './Components/layout/NavBar'
import { Footer } from './Components/layout/Footer'
import { RoomListing } from './Components/room/RoomListing'
import { Admin } from './Components/admin/Admin'
import { CheckOut } from './Components/bookings/CheckOut'
import { BookingSuccess } from './Components/bookings/BookingSuccess'
import { Bookings } from './Components/bookings/Bookings'

function App() {
 
 
  return (
    <>
      <main>
        <Router basename="/Hotel-Heaven">
          <NavBar />
          <Routes>
            <Route path='/' element={<Home />} />

            <Route path='/edit-room/:roomId' element={<EditRoom />} />

            <Route path='/existing-rooms' element={<ExistingRooms />} />

            <Route path='/add-room' element={<AddRoom />} />

            <Route path='/book-room/:roomId' element={<CheckOut />} />

            <Route path='/browse-all-rooms' element={<RoomListing />} />

            

            <Route path='/admin' element={<Admin />} /> 

            <Route path='/booking-success' element={<BookingSuccess />} />    
            <Route path='/existing-bookings' element={<Bookings />} />    

            

          </Routes>
          
        </Router>
        <Footer />
      </main>
      
      
      

      
      
    </>
  )
}

export default App
