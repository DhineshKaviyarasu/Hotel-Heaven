import React from 'react'
import { Container } from 'react-bootstrap'
import { FaLock } from 'react-icons/fa'
import { FaHeartCircleBolt } from 'react-icons/fa6'

export const Parallax = () => {
  return (
    <div className='parallax mb-5'>
      <Container className='text-center px-5 py-5 justify-content-center'>
        <div className=''>

            <h1>Hotel Heaven <FaHeartCircleBolt/></h1>
        
      
      <h3>We offer the best services for all your needs </h3>
        </div>
      </Container>
    </div>
  )
}
