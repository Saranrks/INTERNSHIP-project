import React, { useState } from 'react';
import { Form, Button, Container } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../css/AddThingForm.css';
;

const AddThingForm = () => {
  const [form, setForm] = useState({
    name: "",
    category: "things",
    subCategory: "",
    price: "",
    brand: "",
    description: "",
    image: null,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setForm({ ...form, image: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    try {
      await axios.post("http://localhost:5000/api/things", formData);
      alert("Thing added successfully!");
      navigate("/admin-dashboard");
    } catch (error) {
      console.error(error);
      alert("Failed to add thing");
    }
  };

  return (
    <div className="thing-form-container">
      <h2>Add New vegetables</h2>
      <button
        type="button"
        className="back-btn"
        onClick={() => navigate("/admin-dashboard")}
      >
        ← Back
      </button>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Name</label>
        <input name="name" onChange={handleChange} required />

        <label>SubCategory</label>
        <input name="subCategory" onChange={handleChange} required />

        <label>Price</label>
        <input
          type="number"
          name="price"
          onChange={handleChange}
          required
        />

        <label>Brand</label>
        <input name="brand" onChange={handleChange} required />

        <label>Description</label>
        <textarea
          rows="3"
          name="description"
          onChange={handleChange}
          required
        ></textarea>

        <label>Image</label>
        <input
          type="file"
          name="image"
          onChange={handleChange}
          required
        />

        <button type="submit" className="submit-btn">
          Add Thing
        </button>
      </form>
    </div>
  );
};

export default AddThingForm;
