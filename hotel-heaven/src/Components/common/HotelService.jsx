import React from 'react'
import { Card, CardText, Col, Container, Row } from 'react-bootstrap'
import {Header} from "./Header"
import { FaClock, 
  FaCocktail, 
  FaParking, 
  FaTshirt, 
  FaUtensils, 
  FaWifi } from 'react-icons/fa'

export const HotelService = () => {
  return (
    <>
      <Container className='mb-2'>
        <Header title={"Our Services"}/>
        <Row>
          <h4 className='text-center'>
            Services at <span className='hotel-color'> Hotel heaven</span>
            <span className='gap-2'>
              <FaClock /> -24-Hour Front Desk</span></h4>
        </Row>
        <hr />
        <Row xs={1} md={2} lg={3}
        className='g-4 mt-2'>

          <Col>
          <Card>
            <Card.Body>
              <Card.Title className='hotel-color'>
              <FaWifi />WiFi
              </Card.Title>
              <Card.Text>
                Stay Connected with High-Speed Internet Access.
              </Card.Text>
            </Card.Body>
          </Card>
          </Col>

          <Col>
          <Card>
            <Card.Body>
              <Card.Title className='hotel-color'>
              <FaUtensils />Breakfast
              </Card.Title>
              <Card.Text>
                Start your day with a delicious and nutritious breakfast buffet.
              </Card.Text>
            </Card.Body>
          </Card>
          </Col>

          <Col>
          <Card>
            <Card.Body>
              <Card.Title className='hotel-color'>
              <FaTshirt />Laundry
              </Card.Title>
              <Card.Text>
                Keep your cloth fresh and clean with our laundry service.
              </Card.Text>
            </Card.Body>
          </Card>
          </Col>
          <Col>
          <Card>
            <Card.Body>
              <Card.Title className='hotel-color'>
              <FaCocktail />Mini-bar
              </Card.Title>
              <Card.Text>
                We have seprate floor for mini-bar , enjoy a refreshing drinks.
              </Card.Text>
            </Card.Body>
          </Card>
          </Col>

          <Col>
          <Card>
            <Card.Body>
              <Card.Title className='hotel-color'>
              <FaParking />Parking
              </Card.Title>
              <Card.Text>
                Premium Parking Serive for Our Customers.
              </Card.Text>
            </Card.Body>
          </Card>
          </Col>

        </Row>

      </Container>
      <hr />
    </>
  )
}
