import React, { useState } from 'react';

export const RoomFilter = ({ data, setFilteredData }) => {
  const [filter, setFilter] = useState("");

  const handleSelectChange = (e) => {
    const selectedRoomType = e.target.value.toLowerCase();
    setFilter(e.target.value);

    const filteredRooms = selectedRoomType ?
      data.filter((room) => room.roomType.toLowerCase().includes(selectedRoomType)) :
      data;

    setFilteredData(filteredRooms);
  };

  const clearFilter = () => {
    setFilter("");
    setFilteredData(data); // Reset to original data when clearing filter
  };

  const roomTypes = ["", ...new Set(data.map((room) => room.roomType))];

  return (
    <div className='input-group mb-3'>
      <span className='input-group-text' id='room-type-filter'>Filter rooms by type</span>

      <select className='form-select' value={filter} onChange={handleSelectChange}>
        <option value="">Select a room type to filter...</option>
        {roomTypes.map((type, index) => (
          <option key={index} value={type}>{type}</option>
        ))}
      </select>

      <button className='btn btn-hotel' type='button' onClick={clearFilter}>Clear Filter</button>
    </div>
  );
};
