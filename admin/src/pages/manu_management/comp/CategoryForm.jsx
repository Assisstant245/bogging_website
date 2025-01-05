import React, { useState } from "react";
import { TextField, Button, CircularProgress } from "@mui/material";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CategoryForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];
    console.log(selectedImage); // Add this line to check if the correct file is selected.
    setImage(selectedImage);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (image) {
      console.log(image); // Add a console log to see if `image` is a valid File object.
      data.append("img", image);
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/addCategory`,
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (response.status === 200) {
        toast.success("Category added successfully!");
        onAdd();
        setFormData({
          name: "",
          description: "",
        });
        setImage(null);
      }
    } catch (error) {
      toast.error("Failed to add category.");
      console.error("Error adding category:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <ToastContainer />
      <div className="row">
        <div className="col-md-4">
          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            margin="dense"
            size="small"
            required
          />
        </div>
        <div className="col-md-4">
          <TextField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            fullWidth
            margin="dense"
            size="small"
          />
        </div>
        <div className="col-md-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ margin: "13px 0" }}
          />
        </div>
      </div>
      <Button
        type="submit"
        variant="contained"
        color="primary"
        fullWidth
        disabled={loading}
      >
        {loading ? <CircularProgress size={24} /> : "Add Category"}
      </Button>
    </form>
  );
};

export default CategoryForm;
