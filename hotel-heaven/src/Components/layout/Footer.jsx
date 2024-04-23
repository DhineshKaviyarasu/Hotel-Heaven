import React from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import { FaHeart } from 'react-icons/fa';

export const Footer = () => {

  let today = new Date();

  return (
    <footer className='by-dark text-dark py-3 footer mt-lg-5'>
      <Container>
        <Row>
          <Col xs={12} md={12} className='text-center'>
          <p>&copy;{today.getFullYear()} Dhinesh<FaHeart /></p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
