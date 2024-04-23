import React from 'react'
import { MainHeader } from '../layout/MainHeader'
import { HotelService } from '../common/HotelService'
import { Parallax } from '../common/Parallax'
import { RoomCarousel } from '../common/RoomCarousel'

export const Home = () => {
  return (
    <section>
      <MainHeader />

      <section className='container'>
        <RoomCarousel />
        <Parallax />
        <HotelService />
        <RoomCarousel />
        <Parallax />
        <RoomCarousel />
      </section>
    </section>
  )
}
