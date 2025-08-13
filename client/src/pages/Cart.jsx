import React, { useContext, useState } from 'react';
import { Container, Card, Row, Col, Button, Image, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../compontents/CartContext';
import Footer from '../compontents/Footer';
import axios from 'axios';

const Cart = () => {
  const { cartItems, clearCart } = useContext(CartContext);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const userId = 'demo-user'; // Replace with actual user ID from auth context if available

  const total = cartItems.reduce((acc, item) => acc + Number(item.price), 0);

  const handleSubmitCart = async () => {
    try {
      const response = await axios.post(`http://localhost:5000/api/cart/${userId}`, {
        items: cartItems,
      });
      setSubmitted(true);
      clearCart(); // optional: clear local cart
    } catch (err) {
      console.error(err);
      setError('Failed to submit cart. Please try again.');
    }
  };

  return (
    <Container className="my-4">
      <h2 className="text-center mb-4">Cart</h2>

      {error && <Alert variant="danger">{error}</Alert>}
      {submitted && (
        <Alert variant="success">
          Cart submitted for admin approval. You will see it once approved.
        </Alert>
      )}

      {cartItems.length === 0 && !submitted ? (
        <p className="text-center text-danger">Your cart is empty.</p>
      ) : (
        <>
          <Row className="g-4">
            {cartItems.map((item, index) => (
              <Col key={index} md={4} className="d-flex">
                <Card className="w-100 d-flex flex-column align-items-center p-3">
                  <div style={{ height: '180px', width: '100%', overflow: 'hidden' }}>
                    <Image
                      src={`http://localhost:5000/${item.image}`}
                      alt={item.name}
                      style={{ height: '100%', width: '100%', objectFit: 'fill' }}
                      fluid
                    />
                  </div>
                  <Card.Body className="d-flex flex-column text-center">
                    <Card.Title>{item.name}</Card.Title>
                    <Card.Text className="mb-2">₹{item.price}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          <div className="text-center mt-4">
            <h4>Total: ₹{total.toFixed(2)}</h4>

            <div className="d-flex justify-content-center gap-3 mt-3">
              <Button
                variant="primary"
                onClick={() => navigate('/payment')}
                disabled={cartItems.length === 0}
              >
                Proceed to Payment
              </Button>
            </div>
          </div>
        </>
      )}

      <Footer />
    </Container>
  );
};

export default Cart;