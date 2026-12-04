import axios from "axios";

export const api = axios.create({
  baseURL : "https://hotel-heaven-api-u23e.onrender.com"
});


// this function add new room to database
export async function addRoom(photo,roomType,roomPrice){
  const formData = new FormData();
  formData.append("photo",photo)
  formData.append("roomType",roomType)
  formData.append("roomPrice",roomPrice)

  const response = await api.post("/rooms/add/new-room", formData);

  if(response.status === 200 || response.status === 201){
    return true
  }
  else{
    return false
  }
}


// this is function gets all room types from database
export async function getRoomTypes(){
    try{
      const response = await api.get("/rooms/room/types")
      
      console.log(response)
      return response.data;

    }
    catch(e){
      throw new Error("Error Fetching Room Types")
    }
};


//This function get all rooms from database
export async function getAllRooms() {
  try{
    const result = await api.get("/rooms/all-rooms")

    return result.data;
  }catch(e){
    throw new Error("Error fetching Rooms")
  }
}

//Fuction for delete room by id
export async function deleteRoom(roomId) {
  try{
    const result = await api.delete(`/rooms/delete/room/${roomId}`)

    return result.data;
  }catch(e){
    throw new Error("Error deleting Rooms")
  }
}

//Function for update the existing Room
export async function updateRoom(roomId, roomData) {

  const formData = new FormData();
  formData.append("roomType",roomData.roomType)
  formData.append("roomPrice",roomData.roomPrice)
  formData.append("photo",roomData.photo)

  const response = await api.put(`/rooms/update/${roomId}`,formData)
  
  return response;
}

//Fuction to get room by id
export async function getRoomById(roomId) {
  try
  {
    const result = await api.get(`/rooms/room/${roomId}`)
    
    return result.data;
  }
  catch(e){
    throw new Error(`Error fetching Room ${error.message}`)
  }

}

// Booking functions...

//save Booking
export async function bookRoom(roomId, booking) {
  try{
    const response = await api.post(`/bookings/room/${roomId}/booking`, booking);

    return response.data;
  }
  catch(e){
    if(e.response && e.response.data){
      throw new Error(e.response.data)
    }else{
      throw new Error(`Error booking room :  ${e.message}`)
    }
  }
  
}


//fetch all bookings in db
export async function getAllBookings() {
  try{
    const result = await api.get("/bookings/all-bookings")
    return result.data
  }
  catch(e){
    throw new Error(`Error Fetching bookings : ${e.message}`)
  }
  
}

 //get booking by bookingConfirmation Code

export async function getBookingByConfirmationCode(confirmationCode) {
  try{
    const result = await api.get(`/bookings/confirmation/${confirmationCode}`)

    return result.data
  }
  catch(e){
    if(e.response && e,response.data){
    throw new Error(e.response.data)
    }
    else{
      throw new Error (`Error finding booking confirmation code : ${e.message}`)
    }

  }
  
} 


// Cancel Booking

export async function cancelBooking(bookingId) {
  try{
    const result = await api.delete(`/bookings/booking/${bookingId}/delete`)

    return result.data
  }
  catch(e){
    throw new Error (`Error Cancelling booking : ${e.message}`)
  }
}




