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
import FirstPageIcon from "@mui/icons-material/FirstPage";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import LastPageIcon from "@mui/icons-material/LastPage";
import TextField from "@mui/material/TextField";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers-pro/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers-pro/AdapterDayjs";
import { DateRangePicker } from "@mui/x-date-pickers-pro/DateRangePicker";
import dayjs from "dayjs";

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

function Manuscripts() {
  const loggedUserId = sessionStorage.getItem("userId");
  const loggedUserType = sessionStorage.getItem("userType");
  const [loader, setLoader] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(15);
  const [searchQuery, setSearchQuery] = useState("");
  const [rows, setRows] = useState([]);
  const [maxWidth, setMaxWidth] = React.useState("md");
  const [fullWidth, setFullWidth] = React.useState(true);

  const [dateRange, setDateRange] = useState([
    dayjs().subtract(15, "day"),
    dayjs(),
  ]);
  const [fromDate, toDate] = dateRange;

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
    manuStatus,
    manuEdiCmnt,
    manuMeComnts,
    manuDownloadStatus,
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
      manuStatus,
      manuEdiCmnt,
      manuMeComnts,
      manuDownloadStatus,
      manuAssignedStatus,
    };
  }

  const fetchData = async () => {
    const start = fromDate.format("YYYY-MM-DD");
    const end = toDate.format("YYYY-MM-DD");
    const endDate = new Date(end);
    endDate.setDate(endDate.getDate() + 1);
    const newEnd = endDate.toISOString().split("T")[0];
    setLoader(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/getAllManuAdmin`,
        {
          from: start,
          to: newEnd,
        }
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
          manu.manu_status,
          manu.manu_edi_cmnt,
          manu.manu_me_cmnt,
          manu.manu_down_status,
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

  const [openCommentsModal, setOpenCommentsModal] = useState(false);
  const [selectedCommentsRow, setSelectedCommentsRow] = useState(null);

  const handleCommentsModal = (row) => {
    setSelectedCommentsRow(row);
    setOpenCommentsModal(true);
  };

  const handleCloseCommentsModal = () => {
    setOpenCommentsModal(false);
    setSelectedCommentsRow(null);
  };

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);

  const handleClick = (event, row) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
    console.log(row);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedRow(null);
  };

  // Return to Author by Editorial Office
  const [retOpen, setRetOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [comments, setComments] = useState("");
  const [filePath, setFilePath] = useState("");
  const [retSelectedRow, setRetSelectedRow] = useState(null);
  const [retLoader, setRetLoader] = useState(false);
  const [retFileLoader, setRetFileLoader] = useState(false);

  const handleReturnToAuthor = (row) => {
    setRetSelectedRow(selectedRow);
    setRetOpen(true);
  };

  const handleRetClose = () => {
    setRetOpen(false);
    setSelectedFile(null);
    setComments("");
    setFilePath("");
    setRetSelectedRow(null);
    handleClose();
  };

  const handleFileUpload = async (file) => {
    setRetFileLoader(true);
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
    } finally {
      setRetFileLoader(false);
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
      await axios.post(`${import.meta.env.VITE_API_URL}/returnToAuthor`, data);
      handleRetClose();
      fetchData();
    } catch (error) {
      console.error("Error submitting data:", error);
    } finally {
      setRetLoader(false);
    }
  };

  // Sent to M.E
  const [sendToMeOpen, setSendToMeOpen] = useState(false);
  const [selectedTurFile, setSelectedTurFile] = useState(null);
  const [similarityValue, setSimilarityValue] = useState("");
  const [turFilePath, setTurFilePath] = useState("");
  const [sendToMeSelectedRow, setSendToMeSelectedRow] = useState(null);
  const [sendToMeLoader, setSendToMeLoader] = useState(false);
  const [sendToMeFileLoader, setSendToMeFileLoader] = useState(false);

  const handleSendToMe = (row) => {
    setSendToMeSelectedRow(selectedRow);
    setSendToMeOpen(true);
  };

  const handleSendToMeClose = () => {
    setSendToMeOpen(false);
    setSelectedTurFile(null);
    setSimilarityValue("");
    setTurFilePath("");
    setSendToMeSelectedRow(null);
    handleClose();
  };

  const handleTurFileUpload = async (file) => {
    setSendToMeFileLoader(true);
    const formData = new FormData();
    formData.append("turnitinFile", file);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/uploadTurnitin`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setTurFilePath(response.data.path);
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setSendToMeFileLoader(false);
    }
  };

  const handleSendToMeSubmit = async () => {
    setSendToMeLoader(true);
    const data = {
      sendme_manu_turnitin_file: filePath,
      sendme_manu_similarity: similarityValue,
      sendme_manu_file_id: sendToMeSelectedRow.manuFileId,
      sendme_manu_id: sendToMeSelectedRow.manuId,
      sendme_manu_user_email: sendToMeSelectedRow.manuUserEmail,
      sendme_manu_user_name: sendToMeSelectedRow.manuUserName,
      sendme_manu_title: sendToMeSelectedRow.manuTitle,
      sendme_manu_year: sendToMeSelectedRow.manuYear,
      sendme_manu_pno: sendToMeSelectedRow.manuPno,
      updated_by: 3,
    };

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/sendToMe`, data);
      handleSendToMeClose();
      fetchData();
    } catch (error) {
      console.error("Error submitting data:", error);
    } finally {
      setSendToMeLoader(false);
    }
  };

  const [openRetCommentsModal, setOpenRetCommentsModal] = useState(false);
  const [selectedRetCommentsRow, setSelectedRetCommentsRow] = useState(null);

  const handleRetCommentsModal = (row) => {
    setSelectedRetCommentsRow(row);
    setOpenRetCommentsModal(true);
  };

  const handleCloseRetCommentsModal = () => {
    setOpenRetCommentsModal(false);
    setSelectedRetCommentsRow(null);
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
                        <h1>All Manuscripts</h1>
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
                              All Manuscripts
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
                      maxWidth={maxWidth}
                      fullWidth={fullWidth}
                      open={openCommentsModal}
                      onClose={handleCloseCommentsModal}
                    >
                      <DialogTitle>
                        <h1 className="text-center">Comments on Rejection</h1>
                      </DialogTitle>
                      <DialogContent>
                        {selectedCommentsRow ? (
                          <>
                            <p>
                              {selectedCommentsRow.manuEdiCmnt ? (
                                <>
                                  <strong>
                                    Comments by Editorial Office:{" "}
                                  </strong>
                                  {selectedCommentsRow.manuEdiCmnt}
                                </>
                              ) : (
                                <></>
                              )}
                            </p>
                            {selectedCommentsRow.manuFileMeRep ? (
                              <a
                                href={`${
                                  import.meta.env.VITE_MAIN_URL
                                }/downloadReply/${
                                  selectedCommentsRow.manuFileMeRep
                                }`}
                                download
                              >
                                <i className="text-info fa fa-download download-icon"></i>{" "}
                                Download Reply File
                              </a>
                            ) : (
                              <></>
                            )}
                          </>
                        ) : (
                          <></>
                        )}
                      </DialogContent>
                      <DialogActions>
                        <Button
                          onClick={handleCloseCommentsModal}
                          color="primary"
                        >
                          Cancel
                        </Button>
                      </DialogActions>
                    </Dialog>

                    <Dialog
                      maxWidth={maxWidth}
                      fullWidth={fullWidth}
                      open={retOpen}
                      onClose={handleClose}
                    >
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
                          disabled={!comments || retLoader || retFileLoader}
                        >
                          {retLoader ? "Submitting..." : "Submit"}
                        </Button>
                      </DialogActions>
                    </Dialog>

                    <Dialog
                      maxWidth={maxWidth}
                      fullWidth={fullWidth}
                      open={sendToMeOpen}
                      onClose={handleClose}
                    >
                      <DialogTitle>Send to Me</DialogTitle>
                      <DialogContent>
                        <div className="row mt-2">
                          <div className="col-md-6">
                            <TextField
                              label="Similarity Value"
                              type="number"
                              size="small"
                              variant="outlined"
                              fullWidth
                              value={similarityValue}
                              onChange={(e) =>
                                setSimilarityValue(e.target.value)
                              }
                              sx={{ marginBottom: 2 }}
                            />
                          </div>
                          <div className="col-md-6">
                            <Button variant="contained" component="label">
                              Upload File
                              <input
                                type="file"
                                hidden
                                onChange={(e) =>
                                  handleTurFileUpload(e.target.files[0])
                                }
                              />
                            </Button>
                            {turFilePath && <p>File uploaded: {turFilePath}</p>}
                          </div>
                        </div>
                      </DialogContent>
                      <DialogActions>
                        <Button onClick={handleSendToMeClose} color="primary">
                          Cancel
                        </Button>
                        <Button
                          onClick={handleSendToMeSubmit}
                          color="primary"
                          disabled={
                            !similarityValue ||
                            !turFilePath ||
                            sendToMeLoader ||
                            sendToMeFileLoader
                          }
                        >
                          {sendToMeLoader ? "Submitting..." : "Submit"}
                        </Button>
                      </DialogActions>
                    </Dialog>

                    <Dialog
                      maxWidth={maxWidth}
                      fullWidth={fullWidth}
                      open={openRetCommentsModal}
                      onClose={handleCloseRetCommentsModal}
                    >
                      <DialogTitle>
                        <h1 className="text-center">
                          Comments by E.I.C on Rejection
                        </h1>
                      </DialogTitle>
                      <DialogContent>
                        {selectedRetCommentsRow ? (
                          <>
                            <p>
                              {selectedRetCommentsRow.manuMeComnts ? (
                                <>
                                  <strong>Comments by E.I.C: </strong>
                                  {selectedRetCommentsRow.manuMeComnts}
                                </>
                              ) : (
                                <></>
                              )}
                            </p>
                            {selectedRetCommentsRow.manuFileMeRep ? (
                              <a
                                href={`${
                                  import.meta.env.VITE_MAIN_URL
                                }/downloadReply/${
                                  selectedRetCommentsRow.manuFileMeRep
                                }`}
                                download
                              >
                                <i className="text-info fa fa-download download-icon"></i>{" "}
                                Download Reply File
                              </a>
                            ) : (
                              <></>
                            )}
                          </>
                        ) : (
                          <></>
                        )}
                      </DialogContent>
                      <DialogActions>
                        <Button
                          onClick={handleCloseRetCommentsModal}
                          color="primary"
                        >
                          Cancel
                        </Button>
                      </DialogActions>
                    </Dialog>

                    <TableContainer component={Paper}>
                      <div className="row mx-2">
                        {/* <div className="col-md-6">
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
                        </div> */}
                        <div className="col-md-8">
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DateRangePicker"]}>
                              <DateRangePicker
                                value={dateRange}
                                onChange={(newValue) => setDateRange(newValue)}
                                localeText={{
                                  start: "From Date",
                                  end: "To Date",
                                }}
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        </div>
                        <div className="col-md-4">
                          <Button
                            onClick={fetchData}
                            variant="contained"
                            size="large"
                            sx={{
                              height: "50px",
                              marginTop: 1,
                            }}
                          >
                            Get Data
                          </Button>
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
                            <TableCell style={{ width: 505 }}>Title</TableCell>
                            <TableCell style={{ width: 10 }}>File</TableCell>
                            <TableCell style={{ width: 10 }}>Status</TableCell>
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
                              <TableCell style={{ width: 505 }}>
                                {row.manuTitle}
                                <br />
                                <div className="row">
                                  <div className="col-md-12">
                                    <span
                                      className="text-info show-icon"
                                      onClick={() =>
                                        seeAuthors(row.manuAuthors)
                                      }
                                    >
                                      <i className="fa fa-users"></i>{" "}
                                      {formatAuthors(row.manuAuthors)}
                                    </span>
                                  </div>
                                </div>
                                <div className="row">
                                  <div className="col-md-6">
                                    <strong className="text-info">
                                      <a href={"mailto:" + row.manuUserEmail}>
                                        {row.manuUserEmail}
                                        {" *"}
                                      </a>
                                    </strong>
                                  </div>
                                  <div className="col-md-6">
                                    <span
                                      onClick={() =>
                                        handleSuggestedReviewers(row.manuId)
                                      }
                                      className="text-info suggest-icon"
                                    >
                                      Suggested Reviewers
                                    </span>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell style={{ width: 10 }}>
                                {row.manuFile ? (
                                  <a
                                    href={`${
                                      import.meta.env.VITE_MAIN_URL
                                    }/downloadManuForEditorial/${
                                      row.manuFile
                                    }/${row.manuId}`}
                                    download
                                    target="_blank"
                                  >
                                    <i
                                      className={
                                        row.manuDownloadStatus == 1
                                          ? "text-success fa fa-download download-icon"
                                          : "text-info fa fa-download download-icon"
                                      }
                                    ></i>
                                  </a>
                                ) : (
                                  <>N/A</>
                                )}
                              </TableCell>
                              <TableCell style={{ width: 10 }}>
                                {row.manuStatus == 0 ? (
                                  <>
                                    Ret. by Editorial Off{" "}
                                    <span
                                      className="all-icon text-info fa fa-eye"
                                      onClick={() => handleCommentsModal(row)}
                                    ></span>
                                  </>
                                ) : row.manuStatus == 1 ? (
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
                                        onClick={() =>
                                          handleReturnToAuthor(row)
                                        }
                                      >
                                        Return to Author
                                      </MenuItem>

                                      <MenuItem
                                        onClick={() => handleSendToMe(row)}
                                      >
                                        Send to E.I.C
                                      </MenuItem>
                                    </Menu>
                                  </>
                                ) : row.manuStatus == 2 ||
                                  row.manuStatus == 5 ? (
                                  <span>Sent to E.I.C</span>
                                ) : row.manuStatus == 3 ? (
                                  <span>
                                    Returned by E.I.C{" "}
                                    <i
                                      className="all-icon text-info fa fa-eye"
                                      onClick={() =>
                                        handleRetCommentsModal(row)
                                      }
                                    ></i>
                                  </span>
                                ) : row.manuStatus == 4 ? (
                                  <span>
                                    {row.manuAssignedStatus == 1
                                      ? "Sent to S.E"
                                      : row.manuAssignedStatus == 2
                                      ? "In Review"
                                      : row.manuAssignedStatus == 3
                                      ? "Processed"
                                      : "Reversed"}
                                  </span>
                                ) : row.manuStatus == 6 ? (
                                  <span>Proceed by S.E</span>
                                ) : row.manuStatus == 7 ? (
                                  <span>
                                    Rejected by E.I.C{" "}
                                    <i
                                      className="all-icon text-info fa fa-eye"
                                      onClick={() =>
                                        handleRetCommentsModal(row)
                                      }
                                    ></i>
                                  </span>
                                ) : row.manuStatus == 8 ? (
                                  <span>Paper Accepted</span>
                                ) : row.manuStatus == 9 ? (
                                  <span>Pre Galley Proof</span>
                                ) : row.manuStatus == 10 ? (
                                  <span>Ready Galley Proof</span>
                                ) : row.manuStatus == 14 ? (
                                  <span>Final Galley Proof</span>
                                ) : row.manuStatus == 12 ? (
                                  <span>Publications</span>
                                ) : row.manuStatus == 13 ? (
                                  <span>Published</span>
                                ) : (
                                  <>
                                    <span
                                      className="all-icon text-info"
                                      onClick={() => handleCommentsModal(row)}
                                    >
                                      View
                                    </span>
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
                                15,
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
}

export default Manuscripts;
