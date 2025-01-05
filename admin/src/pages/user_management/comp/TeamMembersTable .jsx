import React, { useEffect, useState } from "react";
import {
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TablePagination,
  Box,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loader from "../../../comp/Loader";

const TeamMembersTable = ({ refresh }) => {
  const [loader, setLoader] = useState(false);
  const [teamMembers, setTeamMembers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editData, setEditData] = useState(null);
  const [image, setImage] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const fetchTeamMembers = async () => {
    setLoader(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/getTeamMembers`
      );
      setTeamMembers(response.data.teamMembers);
    } catch (error) {
      console.error("Error fetching team members:", error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    fetchTeamMembers(); // Fetch team members whenever the component mounts or `refresh` changes
  }, [refresh]);

  const filteredMembers = teamMembers.filter((member) =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleEditClick = (member) => {
    setEditData({ ...member });
  };

  const handleEditClose = () => {
    setEditData(null);
    setImage(null);
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSaveEdit = async () => {
    const formData = new FormData();
    if (
      !editData.name ||
      !editData.specialization ||
      !editData.email ||
      !editData.slug
    ) {
      toast.error("Please fill in all required fields!");
      return;
    }

    formData.append("_method", "PUT"); // Indicate a PUT request
    formData.append("name", editData.name);
    formData.append("slug", editData.slug);
    formData.append("specialization", editData.specialization);
    formData.append("email", editData.email);
    formData.append("mobile", editData.mobile);
    formData.append("linkedin", editData.linkedin);
    formData.append("twitter", editData.twitter);
    formData.append("website", editData.website);
    formData.append("github", editData.github);
    if (image) formData.append("img", image);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/updateTeamMember/${editData.id}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      if (response.status === 200) {
        toast.success("Team member updated successfully!");
        fetchTeamMembers();
        handleEditClose();
      }
    } catch (error) {
      console.error("Error updating team member:", error);
      toast.error("Failed to update team member.");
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
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/deleteTeamMember/${deleteId}`
      );
      toast.success("Team member deleted successfully!");
      fetchTeamMembers();
      handleDeleteClose();
    } catch (error) {
      console.error("Error deleting team member:", error);
      toast.error("Failed to delete team member.");
    }
  };

  return (
    <>
      <ToastContainer />
      {loader ? <Loader /> : <></>}
      <TextField
        label="Search Team Members"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        fullWidth
        margin="dense"
        size="small"
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Specialization</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>LinkedIn</TableCell>
              <TableCell>Twitter</TableCell>
              <TableCell>Website</TableCell>
              <TableCell>Github</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredMembers
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((member) => (
                <TableRow key={member.id}>
                  {editData && editData.id === member.id ? (
                    <>
                      <TableCell>
                        <TextField
                          value={editData.name || ""}
                          onChange={(e) =>
                            setEditData({ ...editData, name: e.target.value })
                          }
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          value={editData.specialization || ""}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              specialization: e.target.value,
                            })
                          }
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          value={editData.email || ""}
                          onChange={(e) =>
                            setEditData({ ...editData, email: e.target.value })
                          }
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          value={editData.mobile || ""}
                          onChange={(e) =>
                            setEditData({ ...editData, mobile: e.target.value })
                          }
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          value={editData.linkedin || ""}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              linkedin: e.target.value,
                            })
                          }
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          value={editData.twitter || ""}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              twitter: e.target.value,
                            })
                          }
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          value={editData.website || ""}
                          onChange={(e) =>
                            setEditData({
                              ...editData,
                              website: e.target.value,
                            })
                          }
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <TextField
                          value={editData.github || ""}
                          onChange={(e) =>
                            setEditData({ ...editData, github: e.target.value })
                          }
                          fullWidth
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          style={{ marginBottom: "8px" }}
                        />
                        <Button onClick={handleSaveEdit} color="primary">
                          Save
                        </Button>
                        <Button onClick={handleEditClose} color="secondary">
                          Cancel
                        </Button>
                      </TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell>{member.name}</TableCell>
                      <TableCell>{member.specialization}</TableCell>
                      <TableCell>{member.email}</TableCell>
                      <TableCell>{member.mobile}</TableCell>
                      <TableCell>
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          LinkedIn
                        </a>
                      </TableCell>
                      <TableCell>
                        <a
                          href={member.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Twitter
                        </a>
                      </TableCell>
                      <TableCell>
                        <a
                          href={member.website}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Website
                        </a>
                      </TableCell>
                      <TableCell>
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Github
                        </a>
                      </TableCell>
                      <TableCell>
                        <IconButton onClick={() => handleEditClick(member)}>
                          <Edit />
                        </IconButton>
                        <IconButton
                          onClick={() => handleDeleteClick(member.id)}
                        >
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredMembers.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />

      <Dialog open={openDeleteDialog} onClose={handleDeleteClose}>
        <DialogTitle>Delete Team Member</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this team member?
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
    </>
  );
};

export default TeamMembersTable;
