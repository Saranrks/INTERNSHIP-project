import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faMapMarkerAlt, faPhone, faClock } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import '../css/footer.css';
import Image from 'react-bootstrap/Image';



const Footer = () => {
  return (
    <footer className="footer-section animated-footer mt-3">
      <div className="container">
        <div className="row pt-5 pb-4">
          {/* Logo & Socials */}
          <div className="col col-md-3 col-sm-12">
            <div className="logo fade-in">
              {/* Logo image removed */}
              <span className="logo-text">FreshHarvest</span>
              <p className="subtitle">Where Fruits & Veggies are Fresh</p>
            </div>
            <div className="social-icons mt-3">
              <a href="#"><FontAwesomeIcon icon={faTwitter} className="icon twitter" /></a>
              <a href="#"><FontAwesomeIcon icon={faInstagram} className="icon instagram" /></a>
              <a href="#"><FontAwesomeIcon icon={faFacebook} className="icon facebook" /></a>
            </div>
          </div>

          {/* About */}
          <div className="col col-md-3 col-sm-6 slide-up">
            <h5 className="footer-title">Get in Touch</h5>
            <ul className="footer-list">
              <li><FontAwesomeIcon icon={faMapMarkerAlt} /> 456 Greenfield Ave, CA</li>
              <li><FontAwesomeIcon icon={faPhone} /> +1 123 456 7890</li>
              <li><FontAwesomeIcon icon={faClock} /> Open Daily: 8AM - 8PM</li>
              <li><FontAwesomeIcon icon={faEnvelope} /> contact@freshharvest.com</li>
            </ul>
          </div>

          {/* Services */}
          <div className="col col-md-3 col-sm-6 slide-up delay-1">
            <h5 className="footer-title">Our Products</h5>
            <ul className="footer-list">
              <li>🍅 Organic Tomatoes</li>
              <li>🥦 Fresh Broccoli</li>
              <li>🥕 Crunchy Carrots</li>
              <li>🍎 Seasonal Apples</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col col-md-3 col-sm-12 slide-up delay-2">
            <h5 className="footer-title">Join Our Community</h5>
            <form>
              <input
                type="email"
                placeholder="Enter your email"
                className="mb-2 email-input"
              />
              <button type="submit" className="w-100 subscribe-btn">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;