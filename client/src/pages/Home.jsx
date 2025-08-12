import { Row, Col, Image, Container, Button, Card } from 'react-bootstrap';
import '../css/home.css';
import CarouselSlide from '../compontents/CarouselSlide';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Carousel from 'react-bootstrap/Carousel';

import { useState } from 'react';
import Footer from '../compontents/Footer';




const Home = () => {
  const [day, setDay] = useState(10);

  const handleChanges = (e) => {
    setDay(Number(e.target.value));
  };

  const totalAmount = day * 100;

  return (
    <div className='body'>
      {/* Carousel */}
<Carousel fade interval={3000} pause="hover" className="fade-in-up">
  <Carousel.Item>
    <Image
      src="/img/17-lifestyle-people-ordering-sushi-home.jpg"
      alt="Carousel 1"
      className="d-block w-100 zoom-on-hover"
    />
  </Carousel.Item>
  <Carousel.Item>
    <video
      className="d-block w-100"
      autoPlay
      loop
      muted
      playsInline
    >
      <source src="/im/5515568-hd_1920_1080_25fps.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  </Carousel.Item>
  <Carousel.Item>
    <Image
      src="/img/bottom_banner_image.png"
      alt="Carousel 3"
      className="d-block w-100 zoom-on-hover"
    />
  </Carousel.Item>
</Carousel>

      <Container className="my-5">
        {/* Store Timings Section */}
        <Row className="align-items-center fade-in-up">
          <Col md={6}>
            <Image
              src="/img/apple_image.png"
              alt="Fresh Grocery Display"
              fluid
              rounded
              className="zoom-on-hover"
            />
          </Col>
          <Col md={6}>
            <h1>Store <span>Timings</span></h1>
            <div className="mb-4">
              <h2>FROM 8AM TO 10PM</h2>
              <p>Fresh fruits, vegetables, and essentials available from morning to night.</p>
            </div>
            <div>
              <h2>BEST PICKS</h2>
              <p>We stock handpicked produce so you get the best taste and nutrition every time.</p>
            </div>
          </Col>
        </Row>

        {/* Services Section */}
        <div className='row mt-3 mb-3 fade-in-up'>
          <div className='col text-center'>
            <Image src='/img/yogurt_image_1.png' height='200px' className="zoom-on-hover" />
            <h1>Custom Grocery Packs</h1>
            <p>Get your own curated basket of seasonal fruits and vegetables, packed fresh for you.</p>
            <Button>Order Now</Button>
          </div>
          <div className='col text-center'>
            <Image src='/img/cheese_image.png' height="200px" className="zoom-on-hover" />
            <h1>Organic Goodies</h1>
            <p>From farm-fresh milk to pesticide-free greens — healthier choices for you and your family.</p>
            <Button>Order Now</Button>
          </div>
          <div className='col text-center'>
            <Image src='/img/brown_bread_image.png' height="200px" className="zoom-on-hover" />
            <h1>Quick Snacks</h1>
            <p>Pick from a wide range of breads, biscuits, and munchies for anytime hunger.</p>
            <Button>Order Now</Button>
          </div>
        </div>

        {/* Banner Section */}
        <div className='pet-shop text-center fade-in-up'>
          <span>Healthy Living</span>
          <h2>Starts with Fresh Food</h2>
          <p className="banner-text">
            Enjoy fresh produce, dairy, and pantry staples at the best prices — every single day.
          </p>
        </div>

        {/* Cards */}
        <Row className='mt-3 fade-in-up'>
          <Col>
            <Card className='card-top'>
              <h1>Fresh Fruits</h1>
              <p>Handpicked seasonal fruits from local farms.</p>
            </Card>
          </Col>
          <Col>
            <Card className='card-top'>
              <h1>Organic Veggies</h1>
              <p>Healthy, pesticide-free vegetables delivered daily.</p>
            </Card>
          </Col>
          <Col>
            <Card className='card-top'>
              <h1>Dairy & Bakery</h1>
              <p>Fresh milk, bread, and baked goods every morning.</p>
            </Card>
          </Col>
        </Row>

        {/* Special Add-Ons */}
        <div className='text-center mb-5 pt-3 fade-in-up'>
          <h1><span>Special</span> Add-Ons</h1>
          <p>Choose from seasonal baskets, exotic fruits, organic snacks, and more.</p>
        </div>

        {/* Product Showcase */}
        <Row className='fade-in-up'>
          <Col>
            <Image src='/img/basmati_rice_image.png' className="zoom-on-hover" />
            <h1>Seasonal Basket</h1>
            <p>Fresh, handpicked produce delivered to your doorstep.</p>
          </Col>
          <Col>
            <Image src='/img/bottles_image.png' height='350px' className="zoom-on-hover" />
          </Col>
          <Col>
            <Image src='/img/banana_image_1.png' className="zoom-on-hover" />
            <h1>Healthy Snacks</h1>
            <p>Wholesome munchies for guilt-free snacking.</p>
          </Col>
        </Row>

        {/* Best Offers */}
        <section className="pet-shop fade-in-up">
          <h1><span>Best</span> Offers</h1>
          <p className="offers-text">
            Stock up on fresh food and save with our daily deals.
          </p>
          <div className="pricing-container">
            <div className="pricing-card">
              <h3>GROCERY PACK</h3>
              <h2>1 Day</h2>
              <ul>
                <li>Fresh Fruits</li>
                <li>Veggies</li>
                <li>Snacks</li>
              </ul>
              <div className="price">₹50</div>
            </div>
            <div className="pricing-card highlight">
              <h3>GROCERY PACK</h3>
              <h2>10 Days</h2>
              <ul>
                <li>Fruits & Veggies</li>
                <li>Dairy</li>
                <li>Organic Snacks</li>
              </ul>
              <div className="price">₹350</div>
            </div>
            <div className="pricing-card">
              <h3>GROCERY PACK</h3>
              <h2>20 Days</h2>
              <ul>
                <li>Full Pantry</li>
                <li>Dairy</li>
                <li>Snacks</li>
              </ul>
              <div className="price">₹500</div>
            </div>
          </div>
        </section>

        {/* Order Form */}
        <Row className='fade-in-up'>
          <Col>
            <Image src='/img/apple_image.png' height='100%' width='100%' className="zoom-on-hover" />
          </Col>
          <Col className='mt-5 pt-5'>
            <span className="quote-title">Get a quote</span>
            <h1>For Grocery Delivery</h1>
            <Form>
              <FloatingLabel controlId="floatingSelectCategory" label="CATEGORY">
                <Form.Select>
                  <option>Open this select</option>
                  <option value="1">Fruits</option>
                  <option value="2">Vegetables</option>
                  <option value="3">Dairy</option>
                </Form.Select>
              </FloatingLabel>
              <br />

              <FloatingLabel controlId="floatingSelectService" label="SERVICE">
                <Form.Select>
                  <option>Open this select</option>
                  <option value="1">Daily Delivery</option>
                  <option value="2">Weekly Basket</option>
                  <option value="3">Custom Order</option>
                </Form.Select>
              </FloatingLabel>

              <div className="slider-container">
                <label className="label text-dark">NUMBER OF Product: <span>{day}</span></label>
                <div className="range-wrapper">
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="1"
                    value={day}
                    onChange={handleChanges}
                    className="custom-range"
                  />
                </div>
                <div className="label text-dark">TOTAL</div>
                <div className="total-amount">
                  ₹{totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
                <div>
                  <Button className='me-5' onClick={() => alert('Order placed! We will contact you soon.')}>Order</Button>
                </div>
              </div>
            </Form>
          </Col>
        </Row>

        <Footer />
      </Container>
    </div>
  );
};

export default Home;