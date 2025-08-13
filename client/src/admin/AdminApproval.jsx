import React, { useEffect, useState } from 'react';
import { Container, Card, Row, Col, Button, Image, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';

const AdminApproval = () => {
  const [pendingProducts, setPendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [approvingId, setApprovingId] = useState(null); // To disable button during approval

  const fetchPendingProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/admin/pending-products');
      setPendingProducts(res.data);
    } catch (error) {
      console.error('Error fetching pending products:', error);
      setErrorMsg('Failed to load pending products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingProducts();
  }, []);

  const approveProduct = async (id) => {
    try {
      setApprovingId(id);
      await axios.put(`http://localhost:5000/api/admin/approve-product/${id}`);
      setSuccessMsg('Product approved successfully.');
      setErrorMsg('');
      fetchPendingProducts();
    } catch (error) {
      console.error('Error approving product:', error);
      setErrorMsg('Failed to approve product.');
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <Container className="my-4">
      <h2 className="text-center mb-4">Admin Product Approval</h2>

      {successMsg && <Alert variant="success">{successMsg}</Alert>}
      {errorMsg && <Alert variant="danger">{errorMsg}</Alert>}

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p>Loading products...</p>
        </div>
      ) : pendingProducts.length === 0 ? (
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
                  <Button
                    variant="primary"
                    onClick={() => approveProduct(item._id)}
                    disabled={approvingId === item._id}
                  >
                    {approvingId === item._id ? 'Approving...' : 'Approve'}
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
