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
import SeFAB from "../buttons/SeFAB";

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

const SectionEditors = () => {
  const [loader, setLoader] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [rows, setRows] = useState([]);
  const [specList, setSpecList] = useState([]);
  const [titleOptions, setTitleOptions] = useState([]);
  const [countryOptions, setCountryOptions] = useState([]);

  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  function createData(
    titleId,
    titleName,
    countryId,
    countryName,
    specId,
    specName,
    userId,
    fName,
    lName,
    affiliation,
    mobile,
    email,
    reviewer,
    sectionEditor
  ) {
    return {
      titleId,
      titleName,
      countryId,
      countryName,
      specId,
      specName,
      userId,
      fName,
      lName,
      affiliation,
      mobile,
      email,
      reviewer,
      sectionEditor,
    };
  }

  const fetchData = async () => {
    setLoader(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/getAllSectionEditors`
      );
      setSpecList(response.data.specialization);
      setTitleOptions(response.data.title);
      setCountryOptions(response.data.countries);
      const users = response.data.section_editors;
      const formattedRows = users.map((user) =>
        createData(
          user.title,
          user.title_name,
          user.country,
          user.country_name,
          user.specialization,
          user.spec_name,
          user.id,
          user.fname,
          user.lname,
          user.affiliation,
          user.mobile,
          user.email,
          user.reviewer,
          user.section_editor
        )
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

  const filteredRows = rows.filter(
    (row) =>
      row.specName.includes(searchQuery) ||
      row.manuTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [selectedSpec, setSelectedSpec] = useState("0");
  const [name, setName] = useState("");

  const handleSearch = async () => {
    setLoader(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/searchSectionEditorByName`,
        {
          subject: selectedSpec,
          user_name: name,
        }
      );
      const users = response.data.section_editors;
      const formattedRows = users.map((user) =>
        createData(
          user.title,
          user.title_name,
          user.country,
          user.country_name,
          user.specialization,
          user.spec_name,
          user.id,
          user.fname,
          user.lname,
          user.affiliation,
          user.mobile,
          user.email,
          user.reviewer,
          user.section_editor
        )
      );
      setRows(formattedRows);
    } catch (error) {
      console.error("Error searching user:", error);
    } finally {
      setLoader(false);
    }
  };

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

  const handleTerminateSe = async (userId) => {
    setLoader(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/terminateSe`, {
        user_id: userId,
      });
      fetchData();
    } catch (error) {
      console.error("Error making reviewer:", error);
    } finally {
      setLoader(false);
    }
  };

  const [editModal, setEditModal] = useState(false);
  const [title, setTitle] = useState("");
  const [country, setCountry] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [mobile, setMobile] = useState("");
  const [editLoader, setEditLoader] = useState("");
  const handleEditSe = () => {
    setEditModal(true);
    setTitle(selectedRow.titleId);
    setCountry(selectedRow.countryId);
    setSpecialization(selectedRow.specId);
    setEmail(selectedRow.email);
    setFirstName(selectedRow.fName);
    setLastName(selectedRow.lName);
    setAffiliation(selectedRow.affiliation);
    setMobile(selectedRow.mobile);
  };

  const handleCloseEditSe = () => {
    setEditModal(false);
    setTitle("");
    setCountry("");
    setSpecialization("");
    setEmail("");
    setFirstName("");
    setLastName("");
    setAffiliation("");
    setMobile("");
    handleClose();
  };

  const handleFormSubmit = async () => {
    setEditLoader(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/editSectionEditor`, {
        id: selectedRow.userId,
        title: title,
        country: country,
        fname: firstName,
        lname: lastName,
        specialization: specialization,
        affiliation: affiliation,
        mobile: mobile,
      });
      handleCloseEditSe();
      fetchData();
    } catch (error) {
      console.error("Error making reviewer:", error);
    } finally {
      setEditLoader(false);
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
                        <h1>All Section Editors</h1>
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
                              All Section Editors
                            </li>
                          </ol>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <Box component={Paper}>
                      <div className="row">
                        <div className="col-md-4 offset-1">
                          <FormControl fullWidth margin="normal" size="small">
                            <InputLabel id="speciality-label">
                              Select Speciality
                            </InputLabel>
                            <Select
                              labelId="speciality-label"
                              value={selectedSpec}
                              onChange={(e) => setSelectedSpec(e.target.value)}
                              label="Select Speciality"
                            >
                              {specList.map((spec) => (
                                <MenuItem key={spec.id} value={spec.name}>
                                  {spec.name}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </div>
                        <div className="col-md-5">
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
                        <Dialog open={editModal} onClose={handleCloseEditSe}>
                          <DialogTitle>Edit Section Editor</DialogTitle>
                          <DialogContent>
                            <div className="row">
                              <div className="col-md-4">
                                <FormControl
                                  fullWidth
                                  size="small"
                                  margin="normal"
                                >
                                  <InputLabel>Title</InputLabel>
                                  <Select
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                  >
                                    {titleOptions.map((option) => (
                                      <MenuItem
                                        key={option.id}
                                        value={option.id}
                                      >
                                        {option.name}
                                      </MenuItem>
                                    ))}
                                  </Select>
                                </FormControl>
                              </div>
                              <div className="col-md-8">
                                <FormControl
                                  fullWidth
                                  size="small"
                                  margin="normal"
                                >
                                  <InputLabel>Country</InputLabel>
                                  <Select
                                    value={country}
                                    onChange={(e) => setCountry(e.target.value)}
                                  >
                                    {countryOptions.map((option) => (
                                      <MenuItem
                                        key={option.id}
                                        value={option.id}
                                      >
                                        {option.country_name}
                                      </MenuItem>
                                    ))}
                                  </Select>
                                </FormControl>
                              </div>
                            </div>

                            <FormControl fullWidth size="small" margin="normal">
                              <InputLabel>Specialization</InputLabel>
                              <Select
                                value={specialization}
                                onChange={(e) =>
                                  setSpecialization(e.target.value)
                                }
                              >
                                {specList.map((option) => (
                                  <MenuItem key={option.id} value={option.id}>
                                    {option.name}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                            <TextField
                              fullWidth
                              margin="normal"
                              label="Email"
                              size="small"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                            />
                            <div className="row">
                              <div className="col-md-6">
                                <TextField
                                  fullWidth
                                  margin="normal"
                                  size="small"
                                  label="First Name"
                                  value={firstName}
                                  onChange={(e) => setFirstName(e.target.value)}
                                />
                              </div>
                              <div className="col-md-6">
                                <TextField
                                  fullWidth
                                  margin="normal"
                                  size="small"
                                  label="Last Name"
                                  value={lastName}
                                  onChange={(e) => setLastName(e.target.value)}
                                />
                              </div>
                            </div>

                            <TextField
                              fullWidth
                              margin="normal"
                              size="small"
                              label="Affiliation"
                              value={affiliation}
                              onChange={(e) => setAffiliation(e.target.value)}
                            />
                            <TextField
                              fullWidth
                              margin="normal"
                              size="small"
                              label="Mobile"
                              value={mobile}
                              onChange={(e) => setMobile(e.target.value)}
                            />
                          </DialogContent>
                          <DialogActions>
                            <Button onClick={handleCloseEditSe} color="primary">
                              Cancel
                            </Button>
                            <Button
                              disabled={
                                !title ||
                                !country ||
                                !specialization ||
                                !email ||
                                !firstName ||
                                !lastName ||
                                !affiliation ||
                                !mobile ||
                                editLoader
                              }
                              onClick={handleFormSubmit}
                              color="primary"
                            >
                              {editLoader ? "Submitting..." : "Submit"}
                            </Button>
                          </DialogActions>
                        </Dialog>
                        <Table
                          sx={{ minWidth: 550 }}
                          aria-label="custom pagination table"
                          size="small"
                        >
                          <TableHead>
                            <TableRow>
                              <TableCell style={{ width: 500 }}>
                                Name / Affiliation
                              </TableCell>
                              <TableCell style={{ width: 50 }}>
                                Specialization
                              </TableCell>
                              <TableCell>Mobile / Email</TableCell>
                              <TableCell>Action</TableCell>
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
                                <TableCell style={{ width: 450 }}>
                                  {row.titleName} {row.fName} {row.lName}
                                  <br />
                                  {row.affiliation}, {row.countryName}
                                </TableCell>
                                <TableCell style={{ width: 50 }}>
                                  {row.specName}
                                </TableCell>
                                <TableCell>
                                  {row.mobile} <br /> {row.email}
                                </TableCell>
                                <TableCell>
                                  <IconButton
                                    aria-label="more"
                                    aria-controls="long-menu"
                                    aria-haspopup="true"
                                    onClick={(event) => handleClick(event, row)}
                                  >
                                    <MoreVertIcon />
                                  </IconButton>
                                  <Menu
                                    id="long-menu"
                                    anchorEl={anchorEl}
                                    keepMounted
                                    open={Boolean(anchorEl)}
                                    onClose={handleClose}
                                  >
                                    <MenuItem
                                      onClick={() =>
                                        handleTerminateSe(selectedRow.userId)
                                      }
                                    >
                                      Terminate S.E
                                    </MenuItem>
                                    <MenuItem onClick={() => handleEditSe()}>
                                      Edit S.E
                                    </MenuItem>
                                  </Menu>
                                </TableCell>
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
                      <SeFAB
                        specList={specList}
                        titleOptions={titleOptions}
                        countryOptions={countryOptions}
                      />
                    </Box>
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

export default SectionEditors;
