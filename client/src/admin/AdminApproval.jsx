import React, { useEffect, useState } from 'react';
import { Container, Card, Row, Col, Button, Image } from 'react-bootstrap';
import axios from 'axios';

const AdminApproval = () => {
  const [pendingProducts, setPendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/pending-products');
      setPendingProducts(res.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching pending products:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingProducts();
  }, []);

  const approveProduct = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/approve-product/${id}`);
      // Refresh the pending list after approval
      fetchPendingProducts();
    } catch (error) {
      console.error('Error approving product:', error);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <Container className="my-4">
      <h2 className="text-center mb-4">Admin Product Approval</h2>
      {pendingProducts.length === 0 ? (
        <p className="text-center text-success">No pending products for approval.</p>
      ) : (
        <Row className="g-4">
          {pendingProducts.map((item) => (
            <Col key={item._id} md={4} className="d-flex">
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
                  <Button variant="primary" onClick={() => approveProduct(item._id)}>
                    Approve
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default AdminApproval;
