import React from 'react'
import { FaHeart } from 'react-icons/fa'

export const MainHeader = () => {
  return (
    <>
    <header className='header-banner'>

    <div className='overlay'></div>
    <div className='animated-texts overlay-content'>
      <h2>
        Welcome to <h1>Hotel Heaven <FaHeart /></h1>
        
      </h2>
      <h4>
        Experience the best hospitality in Town
      </h4>
    </div>
    </header>

    </>
  )
}
