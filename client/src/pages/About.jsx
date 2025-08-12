import React from 'react';
import Accordion from 'react-bootstrap/Accordion';
import { Button, Container, Row, Col, Image, Card } from 'react-bootstrap';
import Footer from '../compontents/Footer';
import Carousel from 'react-bootstrap/Carousel';

import '../css/about.css';

const About = () => {
  return (
    <div className="about-page">
      <Container>
        {/* Hero Section - Video */}
        <div className='aboutimg fade-in'>
          <video
            autoPlay
            loop
            muted
            playsInline
            className='about-video'
          >
            <source src="/im/3198159-hd_1920_1080_25fps.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className='abouttitle slide-up'>
            <h3>ABOUT US</h3>
            <h1>Innovation Meets Passion</h1>
            <Button className="pulse-btn">LEARN MORE</Button>
          </div>
        </div>

        {/* Mission */}
        <Card className='p-3 mt-4 zoom-in'>
          <h3>OUR MISSION</h3>
          <h2>
            <span>Delivering quality products & services</span>
            {' '}that make a real impact
          </h2>
          <Row>
            <Col className='p-3'>
              <p>
                We strive to provide exceptional solutions that bring value and convenience to our customers. 
                Every project we undertake is fueled by dedication, creativity, and attention to detail.
              </p>
              <p>
                Whether you're seeking the latest tech, premium accessories, or expert guidance, 
                we ensure you get the best experience possible.
              </p>
            </Col>
            <Col className='p-5'>
              <Accordion defaultActiveKey="">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>EXPERT TEAM</Accordion.Header>
                  <Accordion.Body>
                    Our professionals bring diverse skills in design, development, and customer engagement.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>QUALITY & RELIABILITY</Accordion.Header>
                  <Accordion.Body>
                    We adhere to strict quality standards to ensure every product and service exceeds expectations.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>CUSTOMER FOCUS</Accordion.Header>
                  <Accordion.Body>
                    Your feedback drives us — we listen, adapt, and deliver tailored solutions for your needs.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </Col>
          </Row>

          {/* Values */}
          <Row className='text-center mt-5'>
            <Col className="fade-in delay-1">
              <img width="50" height="50" src="icons8-heart-100.png" alt="heart" />
              <h2>CUSTOMER FIRST</h2>
              <p>We prioritize building lasting relationships based on trust and transparency.</p>
            </Col>
            <Col className="fade-in delay-2">
              <img width="50" height="50" src="icons8-gift-100.png" alt="gift" />
              <h2>VALUE-DRIVEN</h2>
              <p>Every product and service is designed to add real value to your life or business.</p>
            </Col>
            <Col className="fade-in delay-3">
              <img width="50" height="50" src="icons8-trophy-100.png" alt="trophy" />
              <h2>STRIVING FOR EXCELLENCE</h2>
              <p>We set high standards and continuously push boundaries to achieve them.</p>
            </Col>
          </Row>
        </Card>

        {/* Team */}
        <div className='team-section'>
          <h1 className='text-center mt-5'><span>Meet Our Team of</span></h1>
          <h1 className='text-center'>Creative Professionals</h1>
          <p className='text-center'>From development to customer service, we combine expertise with passion.</p>
          <Row className='text-center mt-4'>
            <Col className="hover-zoom">
              <Image src='/im/pexels-huy-phan-316220-1437614.jpg' height='350px' />
              <h2>Emilia Johnson</h2>
              <h5 style={{ color: '#f55b5b' }}>😍</h5>
            </Col>
            <Col className="hover-zoom">
              <Image src='/im/pexels-karolina-grabowska-4041392.jpg' height='350px' />
              <h2>Peter Ronson</h2>
              <h5 style={{ color: '#f55b5b' }}>😘</h5>
            </Col>
            <Col className="hover-zoom">
              <Image src='/im/s2.jpg' height='350px' />
              <h2>Barbra Stevens</h2>
              <h5 style={{ color: '#f55b5b' }}>😎</h5>
            </Col>
          </Row>
        </div>

        {/* Carousel Section */}
        <div className='mt-5'>
          <Carousel>
            <Carousel.Item>
              <video
                autoPlay
                loop
                muted
                playsInline
                className="d-block w-100"
                height="500"
              >
                <source src="/im/4121557-uhd_3840_2160_25fps.mp4" type="video/mp4" />
              </video>
            </Carousel.Item>
            <Carousel.Item>
              <Image
                className="d-block w-100"
                src="/im/empty-aisles-supermarket-hypermarket-lot-food-drink-items-shelf-fmcg-products-fresh-vegetables-gurgaon-205334616.webp"
                height="500"
                style={{ objectFit: 'cover' }}
              />
            </Carousel.Item>
            <Carousel.Item>
              <video
                autoPlay
                loop
                muted
                playsInline
                className="d-block w-100"
                height="500"
              >
                <source src="/im/images.jpg" type="video/mp4" />
              </video>
            </Carousel.Item>
          </Carousel>
        </div>

        {/* Info Section */}
        <div className='centerimg mt-5'>
          <Row className='centerimg'>
            <Col className="slide-left">
              <h1><span>We’re Here to Help</span></h1>
              <h1>Whenever You Need Us</h1>

              <div className='centertag1'>
                <h3><span>CONSULTATIONS</span></h3>
                <p>Schedule a call with our experts to discuss your needs and goals.</p>

                <h3><span>WORKING HOURS</span></h3>
                <p>Saturday to Thursday — 9 AM to 6 PM</p>
              </div>
            </Col>

            <Col className="slide-right">
              <Card className='text-center m-2 centertag2'>
                <div>
                  <h2 style={{ color: '#f25f5c' }}>Customer Support</h2>
                  <h3>Sat–Thu: 9 AM to 6 PM</h3>
                </div>

                <div>
                  <h2 style={{ color: '#f25f5c' }}>Consultations</h2>
                  <h3>Sat–Thu: 10 AM to 4 PM</h3>
                </div>

                <div>
                  <h2>Live Chat</h2>
                  <h3>24/7 Availability</h3>
                </div>

                <h4>*Closed Fridays</h4>
              </Card>
            </Col>
          </Row>
        </div>
        <Footer />
      </Container>
    </div>
  );
};

export default About;