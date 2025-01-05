import React, { useEffect, useState } from "react";
import {
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TablePagination,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  IconButton,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "../../comp/Header";
import Sidebar from "../../comp/Sidebar";
import Footer from "../../comp/Footer";
import BlogForm from "./blog_comp/BlogForm";
import BlogTable from "./blog_comp/BlogTable";
import Loader from "../../comp/Loader";

const Blog = ({ refresh }) => {
  const loggedUserId = sessionStorage.getItem("userId");
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editData, setEditData] = useState(null);
  const [image, setImage] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [loader, setLoader] = React.useState(false);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/getBlogs`
      );
      setBlogs(response.data.blogs);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/getCategories`
      );
      setCategories(response.data.categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
    fetchCategories();
  }, [refresh]);

  const handleEditClick = (blog) => {
    setEditData({ ...blog });
  };

  const handleEditClose = () => {
    setEditData(null);
    setImage(null);
  };

  const handleSaveEdit = async () => {
    setLoader(true);
    const formData = new FormData();
    if (!editData.title || !editData.content || !editData.category_id) {
      toast.error("Please fill in all required fields!");
      return;
    }

    formData.append("title", editData.title);
    formData.append("content", editData.content);
    formData.append("slug", editData.slug);
    formData.append("summary", editData.summary);
    formData.append("description", editData.description);
    formData.append("keywords", editData.keywords);
    formData.append("is_trending", editData.is_trending ? 1 : 0);
    formData.append("reading_time", editData.reading_time);
    formData.append("category_id", editData.category_id);
    // if (image) formData.append("thumbnail", image);
    if (editData.thumbnail) formData.append("thumbnail", editData.thumbnail);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/updateBlog/${editData.id}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      if (response.status === 200) {
        toast.success("Blog updated successfully!");
        fetchBlogs();
        handleEditClose();
      }
    } catch (error) {
      toast.error("Failed to update blog.");
      console.error("Error updating blog:", error);
    } finally {
      setLoader(false);
    }
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setOpenDeleteDialog(true);
  };

  const handleDeleteClose = () => {
    setOpenDeleteDialog(false);
    setDeleteId(null);
  };

  const handleDeleteConfirm = async () => {
    setLoader(true)
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/deleteBlog/${deleteId}`
      );
      toast.success("Blog deleted successfully!");
      fetchBlogs();
      handleDeleteClose();
    } catch (error) {
      toast.error("Failed to delete blog.");
      console.error("Error deleting blog:", error);
    } finally{
      setLoader(false)
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="app">
        <div className="app-wrap">
          {loader ? <Loader /> : <></>}
          <Header />
          <div className="app-container">
            <Sidebar />
            <div className="app-main" id="main">
              <div className="container-fluid">
                <div className="row">
                  <div className="col-md-12 m-b-30">
                    <div className="d-block d-sm-flex flex-nowrap align-items-center">
                      <div className="page-title mb-2 mb-sm-0">
                        <h1>All Blogs</h1>
                      </div>
                      <div className="ml-auto d-flex align-items-center">
                        <nav>
                          <ol className="breadcrumb p-0 m-b-0">
                            <li className="breadcrumb-item">
                              <a href="index.html">
                                <i className="ti ti-home"></i>
                              </a>
                            </li>
                            <li className="breadcrumb-item">
                              Blogs Management
                            </li>
                            <li
                              className="breadcrumb-item active text-primary"
                              aria-current="page"
                            >
                              All Blogs
                            </li>
                          </ol>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <ToastContainer />
                    <BlogForm
                      categories={categories}
                      loggedUserId={loggedUserId}
                      fetchBlogs={fetchBlogs}
                    />
                    <hr />
                    <TextField
                      label="Search Blogs"
                      variant="outlined"
                      fullWidth
                      margin="dense"
                      size="small"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <BlogTable
                      blogs={filteredBlogs}
                      categories={categories}
                      editData={editData}
                      image={image}
                      handleEditClick={handleEditClick}
                      handleEditClose={handleEditClose}
                      handleSaveEdit={handleSaveEdit}
                      handleDeleteClick={handleDeleteClick}
                      handleChangePage={handleChangePage}
                      handleChangeRowsPerPage={handleChangeRowsPerPage}
                      page={page}
                      rowsPerPage={rowsPerPage}
                    />

                    <Dialog open={openDeleteDialog} onClose={handleDeleteClose}>
                      <DialogTitle>Delete Blog</DialogTitle>
                      <DialogContent>
                        <DialogContentText>
                          Are you sure you want to delete this blog?
                        </DialogContentText>
                      </DialogContent>
                      <DialogActions>
                        <Button onClick={handleDeleteClose} color="primary">
                          Cancel
                        </Button>
                        <Button onClick={handleDeleteConfirm} color="secondary">
                          Delete
                        </Button>
                      </DialogActions>
                    </Dialog>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Blog;
