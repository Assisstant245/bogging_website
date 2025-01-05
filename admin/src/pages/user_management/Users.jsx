import React, { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../../comp/Footer";
import Header from "../../comp/Header";
import Sidebar from "../../comp/Sidebar";
import Loader from "../../comp/Loader";
import PropTypes from "prop-types";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import LastPageIcon from "@mui/icons-material/LastPage";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Select,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

function TablePaginationActions(props) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        {theme.direction === "rtl" ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
      >
        {theme.direction === "rtl" ? (
          <KeyboardArrowRight />
        ) : (
          <KeyboardArrowLeft />
        )}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        {theme.direction === "rtl" ? (
          <KeyboardArrowLeft />
        ) : (
          <KeyboardArrowRight />
        )}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        {theme.direction === "rtl" ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}

TablePaginationActions.propTypes = {
  count: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  page: PropTypes.number.isRequired,
  rowsPerPage: PropTypes.number.isRequired,
};

const Users = () => {
  const [loader, setLoader] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [rows, setRows] = useState([]);
  const [specList, setSpecList] = useState([]);

  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  function createData(id, name, email, userName) {
    return {
      id,
      name,
      email,
      userName,
    };
  }

  const fetchData = async () => {
    setLoader(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/getAllUsers`
      );
      const users = response.data.users;
      const formattedRows = users.map((user) =>
        createData(user.id, user.name, user.email, user.username)
      );
      setRows(formattedRows);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);

  const handleClick = (event, row) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedRow(null);
  };

  const filteredRows = rows.filter((row) =>
    row?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [selectedSpec, setSelectedSpec] = useState("0");
  const [name, setName] = useState("");

  const handleSearch = async () => {
    setLoader(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/searchUserByName`,
        {
          name: name,
        }
      );
      const users = response.data.users;
      const formattedRows = users.map((user) =>
        createData(user.id, user.name, user.email, user.username)
      );
      setRows(formattedRows);
    } catch (error) {
      console.error("Error searching user:", error);
    } finally {
      setLoader(false);
    }
  };

  const handleMakeReviewer = async (userId) => {
    setLoader(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/makeReviewer`, {
        user_id: userId,
      });
      handleSearch();
    } catch (error) {
      console.error("Error making reviewer:", error);
    } finally {
      setLoader(false);
    }
  };

  const handleMakeSe = async (userId) => {
    setLoader(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/makeSe`, {
        user_id: userId,
      });
      handleSearch();
    } catch (error) {
      console.error("Error making reviewer:", error);
    } finally {
      setLoader(false);
    }
  };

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
                        <h1>All Users</h1>
                      </div>
                      <div className="ml-auto d-flex align-items-center">
                        <nav>
                          <ol className="breadcrumb p-0 m-b-0">
                            <li className="breadcrumb-item">
                              <a href="index.html">
                                <i className="ti ti-home"></i>
                              </a>
                            </li>
                            <li className="breadcrumb-item">User Management</li>
                            <li
                              className="breadcrumb-item active text-primary"
                              aria-current="page"
                            >
                              All Users
                            </li>
                          </ol>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
                <Box component={Paper}>
                  <div className="row">
                    <div className="col-md-5 offset-1">
                      <TextField
                        fullWidth
                        margin="normal"
                        label="Enter Name"
                        size="small"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="col-md-2">
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={handleSearch}
                        sx={{
                          marginTop: 2,
                        }}
                      >
                        Search
                      </Button>
                    </div>
                  </div>
                  <TableContainer>
                    <Table
                      sx={{ minWidth: 550 }}
                      aria-label="custom pagination table"
                      size="small"
                    >
                      <TableHead>
                        <TableRow>
                          <TableCell>Name</TableCell>
                          <TableCell>Email</TableCell>
                          <TableCell>User name</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {(rowsPerPage > 0
                          ? filteredRows.slice(
                              page * rowsPerPage,
                              page * rowsPerPage + rowsPerPage
                            )
                          : filteredRows
                        ).map((row) => (
                          <TableRow key={row.title}>
                            <TableCell>{row.name}</TableCell>
                            <TableCell>{row.email}</TableCell>
                            <TableCell>{row.userName}</TableCell>
                          </TableRow>
                        ))}
                        {emptyRows > 0 && (
                          <TableRow style={{ height: 53 * emptyRows }}>
                            <TableCell colSpan={6} />
                          </TableRow>
                        )}
                      </TableBody>
                      <TableFooter>
                        <TableRow>
                          <TablePagination
                            rowsPerPageOptions={[
                              5,
                              10,
                              25,
                              { label: "All", value: -1 },
                            ]}
                            colSpan={3}
                            count={filteredRows.length}
                            rowsPerPage={rowsPerPage}
                            page={page}
                            slotProps={{
                              select: {
                                inputProps: {
                                  "aria-label": "rows per page",
                                },
                                native: true,
                              },
                            }}
                            onPageChange={handleChangePage}
                            onRowsPerPageChange={handleChangeRowsPerPage}
                            ActionsComponent={TablePaginationActions}
                          />
                        </TableRow>
                      </TableFooter>
                    </Table>
                  </TableContainer>
                </Box>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Users;
