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
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";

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

const SeManuscripts = () => {
  const loggedUserId = sessionStorage.getItem("userId");
  const loggedUserType = sessionStorage.getItem("userType");
  const [loader, setLoader] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [rows, setRows] = useState([]);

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
    manuYear,
    manuPno,
    manuDate,
    manuTitle,
    manuFile,
    manuAuthors,
    manuId,
    manuFileId,
    manuUserName,
    manuUserEmail,
    manuSe,
    manuStatus,
    manuAssignedStatus
  ) {
    return {
      manuYear,
      manuPno,
      manuDate,
      manuTitle,
      manuFile,
      manuAuthors,
      manuId,
      manuFileId,
      manuUserName,
      manuUserEmail,
      manuSe,
      manuStatus,
      manuAssignedStatus
    };
  }

  const fetchData = async () => {
    setLoader(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/getAllMeSeManuAdmin`
      );
      const manuscripts = response.data.manuscripts;
      const formattedRows = manuscripts.map((manu) =>
        createData(
          manu.manu_year,
          manu.manu_pno,
          manu.manu_date,
          manu.manu_title,
          manu.manu_file,
          manu.manu_authors,
          manu.manu_id,
          manu.manu_file_id,
          manu.manu_user_name,
          manu.manu_user_email,
          manu.manu_se,
          manu.manu_status,
          manu.manu_last_se_assigned_status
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

  const filteredRows = rows.filter(
    (row) =>
      row.manuYear.toString().includes(searchQuery) ||
      row.manuPno.toString().includes(searchQuery) ||
      row.manuDate.includes(searchQuery) ||
      row.manuTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatAuthors = (authors) => {
    if (authors.length === 0) return "";
    if (authors.length === 1) return authors[0].author_name;
    return (
      authors
        .slice(0, -1)
        .map((author) => author.author_name)
        .join(", ") +
      " and " +
      authors[authors.length - 1].author_name
    );
  };

  const [open, setOpen] = useState(false);
  const [authors, setAuthors] = useState([]);

  const seeAuthors = (authors) => {
    setAuthors(authors);
    setOpen(true);
  };

  const authorsClose = () => {
    setOpen(false);
  };

  const [retOpen, setRetOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [comments, setComments] = useState("");
  const [filePath, setFilePath] = useState("");
  const [retSelectedRow, setRetSelectedRow] = useState(null);
  const [retLoader, setRetLoader] = useState(false);

  const handleReturnToAuthor = (row) => {
    setRetSelectedRow(row);
    setRetOpen(true);
  };

  const handleRetClose = () => {
    setRetOpen(false);
    setSelectedFile(null);
    setComments("");
    setFilePath("");
    setRetSelectedRow(null);
  };

  const handleFileUpload = async (file) => {
    const formData = new FormData();
    formData.append("replyFile", file);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/uploadReply`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setFilePath(response.data.path);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  const handleRetSubmit = async () => {
    setRetLoader(true);
    const data = {
      ret_manu_file_path: filePath,
      ret_manu_comments: comments,
      ret_manu_file_id: retSelectedRow.manuFileId,
      ret_manu_id: retSelectedRow.manuId,
      ret_manu_user_email: retSelectedRow.manuUserEmail,
      ret_manu_user_name: retSelectedRow.manuUserName,
      ret_manu_title: retSelectedRow.manuTitle,
      ret_manu_year: retSelectedRow.manuYear,
      ret_manu_pno: retSelectedRow.manuPno,
      updated_by: 3,
    };

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/returnToAuthorFromMe`,
        data
      );
      handleRetClose();
      fetchData();
    } catch (error) {
      console.error("Error submitting data:", error);
    } finally {
      setRetLoader(false);
    }
  };

  const [openSeModal, setOpenSeModal] = useState(false);
  const [specialityList, setSpecialityList] = useState([]);
  const [selectedSpeciality, setSelectedSpeciality] = useState("");
  const [seList, setSeList] = useState([]);
  const [name, setName] = useState("");
  const [seSelectedRow, setSeSelectedRow] = useState(null);
  const [specLoader, setSpecLoader] = useState(false);
  const [searchLoader, setSearchLoader] = useState(false);
  const [sendingSeLoader, setSendingSeLoader] = useState(false);
  const [maxWidth, setMaxWidth] = React.useState("md");
  const [fullWidth, setFullWidth] = React.useState(true);
  const [sendingId, setSendingId] = useState("");

  const handleSendToSe = (row) => {
    setOpenSeModal(true);
    fetchSpecialityList();
    setSeSelectedRow(selectedRow);
  };

  const handleCloseSeModal = () => {
    setOpenSeModal(false);
    setSelectedSpeciality("");
    setSeList([]);
    setName("");
    setSeSelectedRow(null);
    handleClose();
  };

  const fetchSpecialityList = async () => {
    setSpecLoader(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/getSpeciality`
      );
      setSpecialityList(response.data.specialityList);
    } catch (error) {
      console.error("Error fetching speciality list:", error);
    } finally {
      setSpecLoader(false);
    }
  };

  const handleSpecialityChange = (value) => {
    setSelectedSpeciality(value);
    handleSearchBySpeciality(value);
  };

  const handleSearchByName = async () => {
    setSearchLoader(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/searchSeByName`,
        {
          name,
          spec_id: selectedSpeciality,
        }
      );
      setSeList(response.data.seList);
    } catch (error) {
      console.error("Error searching SE by name:", error);
    } finally {
      setSearchLoader(false);
    }
  };

  const handleSearchBySpeciality = async (specId) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/searchSeBySpecId`,
        {
          spec_id: specId,
        }
      );
      setSeList(response.data.seList);
    } catch (error) {
      console.error("Error searching SE by speciality:", error);
    }
  };

  const handleSendSe = async (se_id, se_name, se_email) => {
    setSendingId(se_id);
    setSendingSeLoader(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/sendToSe`, {
        se_id,
        se_manu_id: seSelectedRow.manuId,
        se_name,
        se_email,
        se_manu_cor_name: seSelectedRow.manuUserName,
        se_manu_title: seSelectedRow.manuTitle,
        se_manu_year: seSelectedRow.manuYear,
        se_manu_pno: seSelectedRow.manuPno,
        user_type: "M",
        updated_by: 3,
      });
      handleCloseSeModal();
      fetchData();
    } catch (error) {
      console.error("Error sending SE to manuscript:", error);
    } finally {
      setSendingSeLoader(false);
    }
  };

  const [openReviewersModal, setOpenReviewersModal] = useState(false);
  const [reviewersList, setReviewersList] = useState([]);

  const handleSuggestedReviewers = async (manu_id) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/getAllManuReviwers`,
        { manu_id }
      );
      setReviewersList(response.data.reviewers);
      setOpenReviewersModal(true);
    } catch (error) {
      console.error("Error fetching reviewers:", error);
    }
  };

  const handleCloseReviewersModal = () => {
    setOpenReviewersModal(false);
    setReviewersList([]);
  };

  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [selectedSeData, setSelectedSeData] = useState(null);

  const handleReverseFromSe = (row, seAssignId, seName, seEmail) => {
    setSelectedSeData({ row, seAssignId, seName, seEmail });
    setOpenConfirmDialog(true);
  };

  const handleCloseConfirmDialog = () => {
    setOpenConfirmDialog(false);
    setSelectedSeData(null);
  };

  const handleConfirmReverse = async () => {
    setLoader(true);
    try {
      const { row, seAssignId, seName, seEmail } = selectedSeData;
      const data = {
        se_assign_id: seAssignId,
        updated_by: loggedUserId,
        se_manu_id: row.manuId,
        se_email: seEmail,
        se_name: seName,
        se_manu_title: row.manuTitle,
        se_manu_year: row.manuYear,
        se_manu_pno: row.manuPno,
      };

      await axios.post(`${import.meta.env.VITE_API_URL}/reverseFromSe`, data);
      handleCloseConfirmDialog();
      fetchData();
    } catch (error) {
      console.error("Error reversing SE assignment:", error);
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
                        <h1>S.E. Assigned Manuscripts</h1>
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
                              Manuscript Management
                            </li>
                            <li
                              className="breadcrumb-item active text-primary"
                              aria-current="page"
                            >
                              S.E. Assigned Manuscripts
                            </li>
                          </ol>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <Dialog open={open} onClose={authorsClose}>
                      <DialogTitle>Authors</DialogTitle>
                      <DialogContent>
                        <DialogContentText>
                          {authors.map((author, index) => (
                            <div key={index}>
                              <strong>{author.author_name}</strong> -{" "}
                              {author.author_affiliation}
                            </div>
                          ))}
                        </DialogContentText>
                      </DialogContent>
                      <DialogActions>
                        <Button onClick={authorsClose} color="primary">
                          Close
                        </Button>
                      </DialogActions>
                    </Dialog>
                    <Dialog open={retOpen} onClose={handleClose}>
                      <DialogTitle>Return to Author</DialogTitle>
                      <DialogContent>
                        <TextField
                          label="Comments"
                          multiline
                          rows={4}
                          variant="outlined"
                          fullWidth
                          value={comments}
                          onChange={(e) => setComments(e.target.value)}
                          sx={{ marginBottom: 2 }}
                        />
                        <Button variant="contained" component="label">
                          Upload File
                          <input
                            type="file"
                            hidden
                            onChange={(e) =>
                              handleFileUpload(e.target.files[0])
                            }
                          />
                        </Button>
                        {filePath && <p>File uploaded: {filePath}</p>}
                      </DialogContent>
                      <DialogActions>
                        <Button onClick={handleRetClose} color="primary">
                          Cancel
                        </Button>
                        <Button
                          onClick={handleRetSubmit}
                          color="primary"
                          disabled={!comments || retLoader}
                        >
                          {retLoader ? "Submitting..." : "Submit"}
                        </Button>
                      </DialogActions>
                    </Dialog>
                    <Dialog
                      maxWidth={maxWidth}
                      fullWidth={fullWidth}
                      open={openSeModal}
                      onClose={handleCloseSeModal}
                    >
                      <DialogTitle>Send to S.E</DialogTitle>
                      <DialogContent>
                        <div className="row">
                          <div className="col-md-5">
                            <TextField
                              select
                              label="Speciality"
                              value={selectedSpeciality}
                              onChange={(e) =>
                                handleSpecialityChange(e.target.value)
                              }
                              fullWidth
                              size="small"
                              variant="outlined"
                              sx={{ marginBottom: 2, marginTop: 2 }}
                            >
                              {specialityList.map((speciality) => (
                                <MenuItem
                                  key={speciality.id}
                                  value={speciality.id}
                                >
                                  {speciality.name}
                                </MenuItem>
                              ))}
                            </TextField>
                          </div>
                          <div className="col-md-5">
                            <TextField
                              label="Name"
                              variant="outlined"
                              fullWidth
                              value={name}
                              size="small"
                              onChange={(e) => setName(e.target.value)}
                              sx={{ marginBottom: 2, marginTop: 2 }}
                            />
                          </div>
                          <div className="col-md-2">
                            <Button
                              variant="contained"
                              onClick={handleSearchByName}
                              size="small"
                              sx={{ marginBottom: 2, marginTop: 2 }}
                            >
                              {searchLoader ? "Searching..." : "Search"}
                            </Button>
                          </div>
                        </div>

                        <div>
                          <Table
                            sx={{ minWidth: 550 }}
                            aria-label="custom pagination table"
                            size="small"
                          >
                            {seList.map((se) => (
                              <TableRow key={se.id}>
                                <TableCell>
                                  {se.fname + " " + se.lname}
                                </TableCell>
                                <TableCell>{se.email}</TableCell>
                                <TableCell>{se.affiliation}</TableCell>
                                <TableCell>
                                  <Button
                                    variant="contained"
                                    onClick={() =>
                                      handleSendSe(se.id, se.fname, se.email)
                                    }
                                    color="success"
                                  >
                                    {sendingSeLoader & (se.id == sendingId)
                                      ? "Sending"
                                      : "Send"}
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </Table>
                        </div>
                      </DialogContent>
                      <DialogActions>
                        <Button onClick={handleCloseSeModal} color="primary">
                          Close
                        </Button>
                      </DialogActions>
                    </Dialog>
                    <Dialog
                      open={openReviewersModal}
                      onClose={handleCloseReviewersModal}
                    >
                      <DialogTitle>Suggested Reviewers</DialogTitle>
                      <DialogContent>
                        <TableContainer component={Paper}>
                          <Table>
                            <TableHead>
                              <TableRow>
                                <TableCell>Name</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Affiliation</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {reviewersList.map((reviewer) => (
                                <TableRow key={reviewer.id}>
                                  <TableCell>{reviewer.name}</TableCell>
                                  <TableCell>{reviewer.email}</TableCell>
                                  <TableCell>{reviewer.affiliation}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      </DialogContent>
                      <DialogActions>
                        <Button
                          onClick={handleCloseReviewersModal}
                          color="primary"
                        >
                          Close
                        </Button>
                      </DialogActions>
                    </Dialog>
                    <Dialog
                      open={openConfirmDialog}
                      onClose={handleCloseConfirmDialog}
                    >
                      <DialogTitle>Confirm Reverse</DialogTitle>
                      <DialogContent>
                        <DialogContentText>
                          Are you sure you want to reverse this SE assignment?
                        </DialogContentText>
                      </DialogContent>
                      <DialogActions>
                        <Button
                          onClick={handleCloseConfirmDialog}
                          color="primary"
                        >
                          No
                        </Button>
                        <Button onClick={handleConfirmReverse} color="primary">
                          Yes
                        </Button>
                      </DialogActions>
                    </Dialog>

                    <TableContainer component={Paper}>
                      <div className="row">
                        <div className="col-md-6 mx-2">
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              marginTop: 1, // Adjust the margin from the top
                            }}
                          >
                            <TextField
                              label="Search by Manuscript Year, Number, Date, or Title"
                              variant="outlined"
                              size="small"
                              onChange={(e) => setSearchQuery(e.target.value)}
                              sx={{
                                width: "100%", // Adjust the width as needed
                                "& .MuiOutlinedInput-root": {
                                  "& fieldset": {
                                    borderColor: "primary.main",
                                  },
                                  "&:hover fieldset": {
                                    borderColor: "primary.dark",
                                  },
                                  "&.Mui-focused fieldset": {
                                    borderColor: "primary.light",
                                  },
                                },
                                "& .MuiInputLabel-outlined": {
                                  color: "primary.main",
                                },
                                "& .MuiInputLabel-outlined.Mui-focused": {
                                  color: "primary.light",
                                },
                                "& .MuiOutlinedInput-input": {
                                  padding: "8px 14px",
                                },
                              }}
                            />
                          </Box>
                        </div>
                      </div>

                      <Table
                        sx={{ minWidth: 550 }}
                        aria-label="custom pagination table"
                        size="small"
                      >
                        <TableHead>
                          <TableRow>
                            <TableCell style={{ width: 20 }}>
                              Manuscript Info
                            </TableCell>
                            <TableCell style={{ width: 450 }}>Title</TableCell>
                            <TableCell style={{ width: 20 }}>File</TableCell>
                            <TableCell style={{ width: 20 }}>
                              Section Editor
                            </TableCell>
                            <TableCell style={{ width: 20 }}>Action</TableCell>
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
                              <TableCell style={{ width: 20 }}>
                                IJAB-{row.manuYear}-{row.manuPno}
                                <br />
                                {row.manuDate}
                              </TableCell>
                              <TableCell style={{ width: 450 }}>
                                {row.manuTitle}
                                <br />
                                <span
                                  className="text-info show-icon"
                                  onClick={() => seeAuthors(row.manuAuthors)}
                                >
                                  <i className="fa fa-users"></i>{" "}
                                  {formatAuthors(row.manuAuthors)}
                                </span>

                                <span
                                  onClick={() =>
                                    handleSuggestedReviewers(row.manuId)
                                  }
                                  className="text-info suggest-icon"
                                >
                                  Suggested Reviewers
                                </span>
                              </TableCell>
                              <TableCell style={{ width: 20 }}>
                                <a
                                  href={`${
                                    import.meta.env.VITE_MAIN_URL
                                  }/downloadManuscript/${row.manuFile}`}
                                  download
                                >
                                  <i className="text-info fa fa-download download-icon"></i>
                                </a>
                              </TableCell>
                              <TableCell>
                                {row.manuSe.map((se, index) => (
                                  <div key={index}>
                                    <strong
                                      className={
                                        se.se_manu_status == 0
                                          ? "text-danger line-through"
                                          : se.se_manu_status == 1
                                          ? "text-warning"
                                          : se.se_manu_status == 2
                                          ? "text-info"
                                          : se.se_manu_status == 3
                                          ? "text-success"
                                          : ""
                                      }
                                    >
                                      {se.se_name}{" "}
                                    </strong>
                                    {se.se_manu_status == 1 ? (
                                      <i
                                        className="fa fa-minus-square text-danger reversed-icon"
                                        title="Reverse from S.E"
                                        onClick={() =>
                                          handleReverseFromSe(
                                            row,
                                            se.se_assign_id,
                                            se.se_name,
                                            se.se_email
                                          )
                                        }
                                      ></i>
                                    ) : (
                                      <></>
                                    )}
                                  </div>
                                ))}
                              </TableCell>

                              <TableCell style={{ width: 20 }}>
                                {loggedUserType === "EO" ? (
                                  <></>
                                ) : (
                                  <>
                                    {row.manuStatus == 5 ? (
                                      <>
                                        <IconButton
                                          aria-label="more"
                                          aria-controls="long-menu"
                                          aria-haspopup="true"
                                          onClick={(event) =>
                                            handleClick(event, row)
                                          }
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
                                            onClick={() => handleSendToSe(row)}
                                          >
                                            Send to S.E
                                          </MenuItem>
                                        </Menu>
                                      </>
                                    ) : (
                                      <>
                                        {row.manuAssignedStatus == 1
                                          ? "In Assignments"
                                          : row.manuAssignedStatus ==
                                            2
                                          ? "In Review"
                                          : row.manuAssignedStatus ==
                                            3
                                          ? "Processed"
                                          : "Reversed"}
                                      </>
                                    )}
                                  </>
                                )}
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
                                  inputProps: { "aria-label": "rows per page" },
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

export default SeManuscripts;
