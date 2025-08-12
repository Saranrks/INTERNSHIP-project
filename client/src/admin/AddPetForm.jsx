import React, { useState } from 'react';
import { Form, Button, Container } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddPetForm = () => {
  const [form, setForm] = useState({
    name: '',
    breed: '',
    price: '',
    age: '',
    category: '',
    subCategory: '',
    description: '',
    image: null
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      if (files[0] && !files[0].type.startsWith('image/')) {
        alert('Please upload an image file.');
        return;
      }
      setForm({ ...form, image: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      await axios.post('http://localhost:5000/api/pets', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      alert('Pet added successfully!');
      navigate('/admin-dashboard');
    } catch (err) {
      console.error(err);
      alert('Error adding pet. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5 text-light">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Add New Pet</h2>
        <Button variant="secondary" onClick={() => navigate('/admin-dashboard')}>Back</Button>
      </div>

      <Form onSubmit={handleSubmit} encType="multipart/form-data">
        <Form.Group className="mb-3">
          <Form.Label> Name</Form.Label>
          <Form.Control name="name" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Breed</Form.Label>
          <Form.Control name="breed" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Price</Form.Label>
          <Form.Control type="number" name="price" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Age</Form.Label>
          <Form.Control name="age" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Control name="category" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>SubCategory</Form.Label>
          <Form.Control name="subCategory" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={3} name="description" onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Image</Form.Label>
          <Form.Control type="file" name="image" accept="image/*" onChange={handleChange} required />
        </Form.Group>

        <Button className="mt-2" type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Pet'}
        </Button>
      </Form>
    </Container>
  );
};

export default AddPetForm;
