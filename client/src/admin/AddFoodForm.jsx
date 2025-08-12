import React, { useState } from 'react';
import { Form, Button, Container } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../css/AddFoodForm.css';



const AddFoodForm = () => {
  const [form, setForm] = useState({
    name: "",
    subCategory: "",
    price: "",
    weight: "",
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
      await axios.post("http://localhost:5000/api/foods", formData);
      alert("✅ Food product added successfully!");
      navigate("/admin-dashboard");
    } catch (err) {
      console.error("Error adding food:", err);
      alert("❌ Failed to add food item. Please try again.");
    }
  };

  return (
    <div className="add-food-container">
      <div className="form-header">
        <h2>Add New Food Product</h2>
        <button
          className="back-btn"
          onClick={() => navigate("/admin-dashboard")}
        >
          ⬅ Back
        </button>
      </div>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Food Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter food name"
          onChange={handleChange}
          required
        />

        <label>Sub-Category</label>
        <input
          type="text"
          name="subCategory"
          placeholder="e.g., Snacks, Beverages"
          onChange={handleChange}
          required
        />

        <label>Price (₹)</label>
        <input
          type="number"
          name="price"
          placeholder="Enter price"
          onChange={handleChange}
          required
        />

        <label>Weight (g/ml)</label>
        <input
          type="text"
          name="weight"
          placeholder="Enter weight"
          onChange={handleChange}
          required
        />

        <label>Brand</label>
        <input
          type="text"
          name="brand"
          placeholder="Enter brand"
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          rows="3"
          placeholder="Enter product description"
          onChange={handleChange}
          required
        ></textarea>

        <label>Image</label>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          required
        />

        <button type="submit" className="submit-btn">
          ➕ Add Food
        </button>
      </form>
    </div>
  );
};

export default AddFoodForm;
