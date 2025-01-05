import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  IconButton,
  FormControl,
  Select,
  MenuItem,
  TablePagination,
  TextField,
  Checkbox, // Import Checkbox here
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

const BlogTable = ({
  blogs,
  categories,
  editData,
  image,
  handleEditClick,
  handleEditClose,
  handleSaveEdit,
  handleDeleteClick,
  handleChangePage,
  handleChangeRowsPerPage,
  page,
  rowsPerPage,
}) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Thumbnail</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {blogs
            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            .map((blog) => (
              <TableRow key={blog.id}>
                {editData && editData.id === blog.id ? (
                  <>
                    <TableCell>
                      <TextField
                        value={editData.title || ""}
                        onChange={(e) =>
                          handleEditClick({
                            ...editData,
                            title: e.target.value,
                          })
                        }
                        fullWidth
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <FormControl fullWidth>
                        <Select
                          value={editData.category_id || ""}
                          onChange={(e) =>
                            handleEditClick({
                              ...editData,
                              category_id: e.target.value,
                            })
                          }
                        >
                          {categories.map((category) => (
                            <MenuItem key={category.id} value={category.id}>
                              {category.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell>
                      
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleEditClick({
                            ...editData,
                            thumbnail: e.target.files[0],
                          })
                        }
                        style={{ marginBottom: "8px" }}
                      />
                    </TableCell>
                    <TableCell>
                    
                      <Checkbox
                        checked={editData.is_trending == 1}
                        onChange={(e) =>
                          handleEditClick({
                            ...editData,
                            is_trending: e.target.checked,
                          })
                        }
                      />
                    </TableCell>
                    <TableCell>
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
                    <TableCell>{blog.title}</TableCell>
                    <TableCell>{blog.category_name}</TableCell>
                    <TableCell>
                      {blog.thumbnail && (
                        <img
                          src={blog.thumbnail}
                          alt={blog.title}
                          style={{ width: "50px" }}
                        />
                      )}
                    </TableCell>
                    <TableCell>
                      <IconButton onClick={() => handleEditClick(blog)}>
                        <Edit />
                      </IconButton>
                      <IconButton onClick={() => handleDeleteClick(blog.id)}>
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </>
                )}
              </TableRow>
            ))}
        </TableBody>
      </Table>
      <TablePagination
        component="div"
        count={blogs.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </TableContainer>
  );
};

export default BlogTable;
