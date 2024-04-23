import React, { useEffect, useState } from 'react'
import { getRoomById, updateRoom } from '../utils/ApiFunction';
import { useParams , Link } from 'react-router-dom';
import { RoomTypeSelector } from '../common/RoomTypeSelector';

export const EditRoom = () => {

  const [room,setRoom] = useState({
    photo : null,
    roomType : "",
    roomPrice : ""
  });

  const [imagepre, setImagePre] = useState("");

  const [successMessage, setSuccessMessage] = useState ("");
  const [errorMessage, setErrorMessage] = useState ("");

  const {roomId} = useParams();

  const handleImageChange = (e) =>{
    const selectedImage = e.target.files[0];
    setRoom ({...room, photo : selectedImage});

    setImagePre(URL.createObjectURL(selectedImage))

  }

  const handleRoomInputChange = (e) => {
    const {name, value} = e.target
    setRoom({...room,[name]: value})
  }

  const handleSubmit = async(e) =>{
    e.preventDefault()
    try{

      const  response = await updateRoom(roomId,room);
      if(response.status === 200){
        setSuccessMessage("Room updated successfully!");
        const updatedRoomData = await getRoomById(roomId)
        setRoom(updatedRoomData);
        setImagePre(updatedRoomData.photo);
        setErrorMessage("");
      }else{
        setErrorMessage("Error updating room")
      }
      

    }
    catch(error){
      console.error(error)
      setErrorMessage(error.message)
    }
    
  }

  useEffect(() =>{
    const fetchRoom = async() =>{
      try{
        const roomData = await getRoomById(roomId)
        setRoom(roomData)
        setImagePre(roomData.photo)
  
      }
      catch(error){
        console.error(error)
      }  
    }
    fetchRoom()
  },[roomId])
    
    

  return (
    <>
      <div className='container, mt-5 mb-5'>
        <h3 className='text-center mb-5 mt-5'>Edit Room</h3>

        <div className='row justify-content-center'>
          <div className='col-md-8    col-lg-6'>
            

            {successMessage && (
              <div className='alert alert-success ' role='alert'>
                {successMessage}
              </div>
            )}
            {errorMessage && (
              <div className='alert alert-danger' role='alert'>
                {errorMessage}
              </div>
            )}



            <form onSubmit={handleSubmit}>

              <div className='mb-3 '>
                  <label  htmlFor="roomType"  className='form-label hotel-color'>Room Type
                  </label>
                  <input type="text"
                  className='form-control'
                  id='roomType'
                  name='roomType'
                  value={room.roomType}
                  onChange={handleRoomInputChange} />
                  

                  
                  
              </div>
              <div className='mb-3 '>
                  <label  htmlFor="roomPrice"  className='form-label'>Room Price
                  </label>
                  <input type="number" className='form-control' required id='roomPrice' name='roomPrice'
                  value={room.roomPrice}
                  onChange={handleRoomInputChange}/>
                   
              </div>

              <div className='mb-3 '>
                  <label  htmlFor="photo"  className='form-label hotel-color'>Room Photo
                  </label>
                  <input required type="file" id='photo' name='photo' className='form-control' 
                  onChange={handleImageChange}/>

                  {imagepre && (
                    <img src={`data:image/jpeg;base64,${imagepre}`} alt="Preview Room Image" style={{maxWidth : "400px",maxHeight : "400px",objectFit:"contain"}}
                    className='mt-3' />
                  )}
                  
              </div>

                <div className='d-grid d-md-flex mt-2'>
                  <Link to={"/existing-rooms"} className='btn btn-outline-info ml-5'>
                    back
                  </Link>
                  <button className='btn btn-outline-warning'
                  type='submit'>Edit Room</button>
                </div>
                
            </form>

          </div>
        </div>
        
      </div>
    </>
  )
}
