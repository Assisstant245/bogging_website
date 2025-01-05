// BlogForm Component
import React, { useState, useRef } from "react";
import {
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import { Editor } from "@tinymce/tinymce-react";
import axios from "axios";
import { toast } from "react-toastify";
import Loader from "../../../comp/Loader";

const BlogForm = ({ categories, loggedUserId, fetchBlogs }) => {
  const editorRef = useRef(null);
  const [blogForm, setBlogForm] = useState({
    title: "",
    content: "",
    slug: "",
    thumbnail: null,
    summary: "",
    description: "",
    keywords: "",
    is_trending: false,
    reading_time: "",
    category_id: "",
    team_id: loggedUserId,
  });

  const [loader, setLoader] = React.useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBlogForm({ ...blogForm, [name]: value });
  };

  const handleContentChange = (content) => {
    setBlogForm({ ...blogForm, content });
  };

  const handleThumbnailChange = (e) => {
    setBlogForm({ ...blogForm, thumbnail: e.target.files[0] });
  };

  const handleSlugCreation = () => {
    const slug = blogForm.title
      .toLowerCase()
      .replace(/ /g, "-")
      .replace(/[^a-z0-9-]/g, "");
    setBlogForm({ ...blogForm, slug });
  };

  const handleSaveBlog = async () => {
    // if (editorRef.current) {
    //   console.log(editorRef.current.getContent());
    // }
    setLoader(true);
    const formData = new FormData();
    if (!blogForm.title || !blogForm.category_id) {
      toast.error("Please fill in all required fields!");
      return;
    }

    formData.append("title", blogForm.title);
    formData.append("content", blogForm.content);
    formData.append("slug", blogForm.slug);
    formData.append("summary", blogForm.summary);
    formData.append("description", blogForm.description);
    formData.append("keywords", blogForm.keywords);
    formData.append("is_trending", blogForm.is_trending);
    formData.append("reading_time", blogForm.reading_time);
    formData.append("category_id", blogForm.category_id);
    formData.append("team_id", blogForm.team_id);
    if (blogForm.thumbnail) formData.append("thumbnail", blogForm.thumbnail);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/createBlog`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      if (response.status === 201 || response.status === 200) {
        toast.success("Blog created successfully!");

        // Explicitly reset the form fields
        setBlogForm({
          title: "",
          content: "",
          slug: "",
          thumbnail: null,
          summary: "",
          description: "",
          keywords: "",
          is_trending: false,
          reading_time: "",
          category_id: "",
          team_id: loggedUserId,
        });

        // Fetch the updated list of blogs
        fetchBlogs();
      }
    } catch (error) {
      toast.error("Failed to create blog.");
      console.error("Error creating blog:", error);
    }finally{
      setLoader(false)
    }
  };

  return (
    <>
      {loader ? <Loader /> : <></>}
      <h2>Upload Blog</h2>
      <div className="row">
        <div className="col-md-12">
          <TextField
            label="Title"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            name="title"
            value={blogForm.title}
            onChange={handleInputChange}
            onBlur={handleSlugCreation}
          />
        </div>
        <div className="col-md-12">
          <div style={{ border: "1px solid #ccc", padding: "5px" }}>
            {/* <Editor
              apiKey="2f94z5pzrvl4ryvz3apf03c1v7x6kcxbgym4j2k8qsw1xyvs"
              value={blogForm.content}
              init={{
                height: 400,
                menubar: true,
                plugins: [
                  "advlist autolink lists link image charmap print preview anchor",
                  "searchreplace visualblocks code fullscreen",
                  "insertdatetime media table paste code help wordcount",
                ],
                toolbar:
                  "undo redo | formatselect | bold italic backcolor | \
                  alignleft aligncenter alignright alignjustify | \
                  bullist numlist outdent indent | removeformat | help",
              }}
              onEditorChange={handleContentChange}
            /> */}
            <Editor
              apiKey="2f94z5pzrvl4ryvz3apf03c1v7x6kcxbgym4j2k8qsw1xyvs"
              value={blogForm.content}
              init={{
                height: 500,
                menubar: true,
                plugins: [
                  "advlist",
                  "autolink",
                  "lists",
                  "link",
                  "image",
                  "charmap",
                  "preview",
                  "anchor",
                  "searchreplace",
                  "visualblocks",
                  "code",
                  "fullscreen",
                  "insertdatetime",
                  "media",
                  "table",
                  "code",
                  "help",
                  "wordcount",
                ],
                toolbar:
                  "undo redo | blocks | " +
                  "bold italic forecolor | alignleft aligncenter " +
                  "alignright alignjustify | bullist numlist outdent indent | " +
                  "removeformat | help",
                content_style: `
      body {
        font-family: "Times New Roman", Times, serif;
        font-size: 14px;
        line-height: 1.6;
        color: #333;
      }
      h1, h2, h3, h4, h5, h6 {
        margin: 1rem 0 0.5rem;
        font-weight: bold;
      }
      h1 {
        font-size: 2rem;
      }
      h2 {
        font-size: 1.75rem;
      }
      h3 {
        font-size: 1.5rem;
      }
      h4 {
        font-size: 1.25rem;
      }
      h5 {
        font-size: 1rem;
      }
      h6 {
        font-size: 0.875rem;
        color: #555;
      }
      p {
        margin-bottom: 1rem;
      }
      a {
        color: #007bff;
        text-decoration: none;
      }
      a:hover {
        text-decoration: underline;
      }
      ul, ol {
        margin: 1rem 0;
        padding-left: 1.5rem;
      }
      ul li, ol li {
        margin-bottom: 0.5rem;
      }
      blockquote {
        margin: 1rem 0;
        padding-left: 1.5rem;
        border-left: 4px solid #ddd;
        color: #555;
        font-style: italic;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        margin: 1rem 0;
      }
      table th, table td {
        border: 1px solid #ddd;
        padding: 8px;
        text-align: left;
      }
      table th {
        background-color: #f8f9fa;
        font-weight: bold;
      }
      table tr:nth-child(even) {
        background-color: #f2f2f2;
      }
      img {
        max-width: 100%;
        height: auto;
        display: block;
        margin: 1rem 0;
      }
      pre {
        background-color: #f8f9fa;
        padding: 10px;
        border-radius: 4px;
        overflow-x: auto;
        font-family: monospace;
        font-size: 13px;
      }
      code {
        background-color: #f8f9fa;
        padding: 2px 4px;
        border-radius: 4px;
        font-family: monospace;
        font-size: 13px;
      }
      hr {
        border: 0;
        border-top: 1px solid #ddd;
        margin: 1.5rem 0;
      }
      .mce-align-left {
        text-align: left;
      }
      .mce-align-center {
        text-align: center;
      }
      .mce-align-right {
        text-align: right;
      }
      .mce-align-justify {
        text-align: justify;
      }
      iframe {
        max-width: 100%;
        height: auto;
        display: block;
        margin: 1rem 0;
        border: none;
      }
    `,
              }}
              onEditorChange={handleContentChange}
            />
          </div>
        </div>
        <div className="col-md-6">
          <TextField
            label="Summary"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            name="summary"
            value={blogForm.summary}
            onChange={handleInputChange}
          />
        </div>
        <div className="col-md-6">
          <TextField
            label="Description"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            name="description"
            value={blogForm.description}
            onChange={handleInputChange}
          />
        </div>
        <div className="col-md-6">
          <TextField
            label="Keywords"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            name="keywords"
            value={blogForm.keywords}
            onChange={handleInputChange}
          />
        </div>
        <div className="col-md-6">
          <FormControl fullWidth size="small" margin="dense">
            <InputLabel>Category</InputLabel>
            <Select
              name="category_id"
              value={blogForm.category_id}
              onChange={handleInputChange}
            >
              {categories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  {category.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
        <div className="col-md-6">
          <TextField
            label="Reading Time"
            variant="outlined"
            fullWidth
            margin="dense"
            size="small"
            name="reading_time"
            value={blogForm.reading_time}
            onChange={handleInputChange}
          />
        </div>
        <div className="col-md-3">
          <input
            type="file"
            accept="image/*"
            onChange={handleThumbnailChange}
            style={{ marginBottom: "8px" }}
          />
        </div>
        <div className="col-md-3">
          <Button onClick={handleSaveBlog} color="primary" variant="contained">
            Save Blog
          </Button>
        </div>
      </div>
    </>
  );
};

export default BlogForm;
