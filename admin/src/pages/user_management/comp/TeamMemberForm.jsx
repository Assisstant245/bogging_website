import React, { useState, useEffect } from "react";
import { TextField, Button, CircularProgress } from "@mui/material";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TeamMemberForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    specialization: "",
    mobile: "",
    email: "",
    description: "",
    linkedin: "",
    twitter: "",
    website: "",
    github: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Auto-generate slug from name
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      slug: prev.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, ""),
    }));
  }, [formData.name]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (image) data.append("img", image);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/addTeamMember`,
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (response.status === 200) {
        toast.success("Team member added successfully!");
        onAdd(); // Trigger the refresh action
        // Reset the form
        setFormData({
          name: "",
          slug: "",
          specialization: "",
          mobile: "",
          email: "",
          description: "",
          linkedin: "",
          twitter: "",
          website: "",
          github: "",
        });
        setImage(null);
      }
    } catch (error) {
      if (error.response && error.response.status === 422) {
        const errors = error.response.data.errors;
        Object.values(errors).forEach((messages) => {
          messages.forEach((message) => toast.error(message));
        });
      } else {
        toast.error("Failed to add team member.");
        console.error("Error adding team member:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <ToastContainer />
      <div className="row">
        <div className="col-md-3">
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
        <div className="col-md-3">
          <TextField
            label="Slug"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            fullWidth
            margin="dense"
            size="small"
            required
          />
        </div>
        <div className="col-md-3">
          <TextField
            label="Specialization"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            fullWidth
            margin="dense"
            size="small"
            required
          />
        </div>
        <div className="col-md-3">
          <TextField
            label="Mobile"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            fullWidth
            margin="dense"
            size="small"
          />
        </div>
        <div className="col-md-3">
          <TextField
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            margin="dense"
            size="small"
            required
          />
        </div>
        <div className="col-md-3">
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
        <div className="col-md-3">
          <TextField
            label="LinkedIn"
            name="linkedin"
            value={formData.linkedin}
            onChange={handleChange}
            fullWidth
            margin="dense"
            size="small"
          />
        </div>
        <div className="col-md-3">
          <TextField
            label="Twitter"
            name="twitter"
            value={formData.twitter}
            onChange={handleChange}
            fullWidth
            margin="dense"
            size="small"
          />
        </div>
        <div className="col-md-3">
          <TextField
            label="Website"
            name="website"
            value={formData.website}
            onChange={handleChange}
            fullWidth
            margin="dense"
            size="small"
          />
        </div>
        <div className="col-md-3">
          <TextField
            label="Github"
            name="github"
            value={formData.github}
            onChange={handleChange}
            fullWidth
            margin="dense"
            size="small"
          />
        </div>
        <div className="col-md-3">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ margin: "13px 0" }}
            size="small"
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
        {loading ? <CircularProgress size={24} /> : "Add Team Member"}
      </Button>
    </form>
  );
};

export default TeamMemberForm;
