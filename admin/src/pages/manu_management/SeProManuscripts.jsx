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
import logo from "../../assets/ijab-logo.png";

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

const SeProManuscripts = () => {
  const loggedUserId = sessionStorage.getItem("userId");
  const loggedUserType = sessionStorage.getItem("userType");
  const [loader, setLoader] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [rows, setRows] = useState([]);

  const [maxWidth, setMaxWidth] = React.useState("md");
  const [fullWidth, setFullWidth] = React.useState(true);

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
    manuSeFile,
    manuAuthors,
    manuId,
    manuFileId,
    manuUserName,
    manuUserEmail,
    manuSe,
    manuStatus,
    manuSeAccept
  ) {
    return {
      manuYear,
      manuPno,
      manuDate,
      manuTitle,
      manuFile,
      manuSeFile,
      manuAuthors,
      manuId,
      manuFileId,
      manuUserName,
      manuUserEmail,
      manuSe,
      manuStatus,
      manuSeAccept,
    };
  }

  const fetchData = async () => {
    setLoader(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/getAllMeSeProManuAdmin`
      );
      const manuscripts = response.data.manuscripts;
      const formattedRows = manuscripts.map((manu) =>
        createData(
          manu.manu_year,
          manu.manu_pno,
          manu.manu_date,
          manu.manu_title,
          manu.manu_file,
          manu.manu_se_file,
          manu.manu_authors,
          manu.manu_id,
          manu.manu_file_id,
          manu.manu_user_name,
          manu.manu_user_email,
          manu.manu_se,
          manu.manu_status,
          manu.manu_se_accept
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
  const [rejFileLoader, setRejFileLoader] = useState(false);

  const handleReturnToAuthor = (row) => {
    setRetSelectedRow(selectedRow);
    setRetOpen(true);
  };

  const handleRetClose = () => {
    setRetOpen(false);
    // setSelectedFile(null);
    // setComments("");
    // setFilePath("");
    setRetSelectedRow(null);
    handleClose();
  };

  const handleFileUpload = async (file) => {
    setRejFileLoader(true);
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
      // setFilePath(response.data.path);
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setRejFileLoader(false);
    }
  };

  const handleRetSubmit = async () => {
    setRetLoader(true);
    const data = {
      // rej_manu_file_path: filePath,
      // rej_manu_comments: comments,
      rej_manu_file_id: retSelectedRow.manuFileId,
      rej_manu_id: retSelectedRow.manuId,
      rej_manu_user_email: retSelectedRow.manuUserEmail,
      rej_manu_user_name: retSelectedRow.manuUserName,
      rej_manu_title: retSelectedRow.manuTitle,
      rej_manu_year: retSelectedRow.manuYear,
      rej_manu_pno: retSelectedRow.manuPno,
      updated_by: 3,
    };

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/rejToAuthorFromMe`,
        data
      );
      handleRetClose();
      handleClose();
      fetchData();
    } catch (error) {
      console.error("Error submitting data:", error);
    } finally {
      setRetLoader(false);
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

  const handleRetToInitial = (row) => {
    setSelectedSeData(selectedRow);
    setOpenConfirmDialog(true);
  };

  const handleCloseConfirmDialog = () => {
    setOpenConfirmDialog(false);
    setSelectedSeData(null);
    handleClose();
  };

  const handleConfirmReverse = async () => {
    setLoader(true);
    try {
      const { row } = selectedSeData;
      const data = {
        updated_by: loggedUserId,
        manu_id: row.manuId,
        manu_file_id: row.manuFileId,
      };

      await axios.post(`${import.meta.env.VITE_API_URL}/reviseManuToEic`, data);
      handleCloseConfirmDialog();
      fetchData();
    } catch (error) {
      console.error("Error revising:", error);
    } finally {
      setLoader(false);
    }
  };

  const [openAcceptModal, setOpenAcceptModal] = useState(false);
  const [selectedAccFile, setSelectedAccFile] = useState(null);
  const [selectedAccRow, setSelectedAccRow] = useState(null);
  const [acceptLoader, setAcceptLoader] = useState(false);

  const acceptManuscript = (row) => {
    setSelectedAccRow(selectedRow);
    setOpenAcceptModal(true);
  };

  const handleCloseAcceptModal = () => {
    setOpenAcceptModal(false);
    setSelectedAccFile(null);
    setSelectedAccRow(null);
    handleClose();
  };

  const handleSubmitAccept = async () => {
    setAcceptLoader(true);
    const formData = new FormData();
    formData.append("acc_file", selectedAccFile);
    formData.append("acc_manu_id", selectedAccRow.manuId);
    formData.append("updated_by", loggedUserId);
    formData.append("acc_manu_user_email", selectedAccRow.manuUserEmail);
    formData.append("acc_manu_user_name", selectedAccRow.manuUserName);
    formData.append("acc_manu_title", selectedAccRow.manuTitle);
    formData.append("acc_manu_year", selectedAccRow.manuYear);
    formData.append("acc_manu_pno", selectedAccRow.manuPno);
    // Add any other necessary data from the row

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/acceptPaper`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      handleCloseAcceptModal();
      fetchData();
    } catch (error) {
      console.error("Error accepting manuscript:", error);
    } finally {
      setAcceptLoader(false);
    }
  };

  const [fetchRepLoader, setFetchRepLoader] = useState(false);
  const [repManuId, setRepManuId] = useState("");
  const [repManuFileId, setRepManuFileId] = useState("");
  const [repManuTitle, setRepManuTitle] = useState("");
  const [repManuYear, setRepManuYear] = useState("");
  const [repManuPno, setRepManuPno] = useState("");
  const [repManuData, setRepManuData] = useState([]);
  const [repShow, setRepShow] = useState(false);
  const repModalClose = () => {
    setRepShow(false);
    setRepManuId("");
    setRepManuFileId("");
    setRepManuTitle("");
    setRepManuYear("");
    setRepManuPno("");
    setRepManuData([]);
  };
  const repModalShow = async (
    manuId,
    manuFileId,
    manuTitle,
    manuYear,
    manuPno
  ) => {
    setFetchRepLoader(true);
    setRepShow(true);
    setRepManuId(manuId);
    setRepManuFileId(manuFileId);
    setRepManuTitle(manuTitle);
    setRepManuYear(manuYear);
    setRepManuPno(manuPno);

    const formData = new FormData();
    formData.append("manu_id", manuId);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/getReviewingReport`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setRepManuData(response.data.all_reviewing);
      // setRepFileData(response.data.files_comment);
    } catch (error) {
      console.error("Error accepting manuscript:", error);
    } finally {
      setFetchRepLoader(false);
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
                        <h1>S.E. Proceeded Manuscripts</h1>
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
                              S.E. Proceeded Manuscripts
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
                      open={retOpen}
                      onClose={handleClose}
                    >
                      <DialogTitle>Return to Author</DialogTitle>
                      <DialogContent>
                        {/* <TextField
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
                        {filePath && <p>File uploaded: {filePath}</p>} */}
                        <p>Are you sure want to reject?</p>
                      </DialogContent>
                      <DialogActions>
                        <Button onClick={handleRetClose} color="primary">
                          Cancel
                        </Button>
                        <Button
                          onClick={handleRetSubmit}
                          color="primary"
                          disabled={rejFileLoader}
                        >
                          {retLoader ? "Submitting..." : "Submit"}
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
                          Are you sure you want to revise the review process?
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
                    <Dialog
                      open={openAcceptModal}
                      onClose={handleCloseAcceptModal}
                    >
                      <DialogTitle>Accept Manuscript</DialogTitle>
                      <DialogContent>
                        <Button variant="contained" component="label">
                          Upload File
                          <input
                            type="file"
                            hidden
                            onChange={(e) =>
                              setSelectedAccFile(e.target.files[0])
                            }
                          />
                        </Button>
                        {selectedAccFile && (
                          <p>File selected: {selectedAccFile.name}</p>
                        )}
                      </DialogContent>
                      <DialogActions>
                        <Button
                          onClick={handleCloseAcceptModal}
                          color="primary"
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleSubmitAccept}
                          color="primary"
                          disabled={acceptLoader || !selectedAccFile}
                        >
                          Submit
                        </Button>
                      </DialogActions>
                    </Dialog>
                    <Dialog
                      maxWidth="xl"
                      fullWidth={fullWidth}
                      open={repShow}
                      onClose={repModalClose}
                    >
                      <DialogTitle>Review Report</DialogTitle>
                      <DialogContent>
                        <div className="container-fluid">
                          {fetchRepLoader ? (
                            <>
                              <div className="row">
                                <div className="col-md-12 text-center">
                                  <i className="text-info">
                                    Fetching Record Please Wait..
                                  </i>
                                </div>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="row">
                                <div className="col-md-2 col-2">
                                  <img
                                    src={logo}
                                    className="img-fluid"
                                    style={{ width: "80px" }}
                                    alt="logo"
                                  />
                                </div>
                                <div className="col-md-8 col-8 report-heading">
                                  <h1>
                                    International Journal of Agriculture and
                                    Biology
                                  </h1>
                                </div>
                                <div className="col-md-2 col-2">
                                  {repManuYear != 0 && repManuPno != 0 ? (
                                    <>
                                      <h5>
                                        IJAB-{repManuYear}-{repManuPno}
                                      </h5>
                                    </>
                                  ) : (
                                    <></>
                                  )}
                                </div>
                              </div>
                              <hr />
                              <div className="row">
                                <div className="col-md-12">
                                  <center>
                                    <h4>{repManuTitle}</h4>
                                  </center>
                                </div>
                              </div>
                              <hr />
                              {repManuData.map((review) => (
                                <div
                                  key={review.file_id}
                                  className="review-card"
                                >
                                  <div className="row">
                                    <div className="col-md-6">
                                      {review.manu_file && (
                                        <p>
                                          <b>Manuscript File:</b>
                                          <a
                                            href={`${
                                              import.meta.env.VITE_MAIN_URL
                                            }/downloadManuscript/${
                                              review.manu_file
                                            }`}
                                            download={review.manu_file}
                                            rel="noreferrer"
                                            target="_blank"
                                            style={{ color: "#000000" }}
                                          >
                                            {" "}
                                            {review.manu_file}
                                          </a>
                                        </p>
                                      )}
                                    </div>
                                    <div className="col-md-6">
                                      {review.se_file && (
                                        <p>
                                          <b>SE File:</b>{" "}
                                          <a
                                            href={`${
                                              import.meta.env.VITE_MAIN_URL
                                            }/downloadReply/${review.se_file}`}
                                            download={review.se_file}
                                            rel="noreferrer"
                                            target="_blank"
                                            style={{ color: "#000000" }}
                                          >
                                            {" "}
                                            {review.se_file}
                                          </a>
                                          {review.se_accept &&
                                          review.se_accept == "yes" ? (
                                            <b className="text-success">
                                              (Accepted)
                                            </b>
                                          ) : (
                                            <b className="text-danger">
                                              (Rejected)
                                            </b>
                                          )}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                  <div className="row">
                                    <div className="col-md-12">
                                      {review.se_comments && (
                                        <p>
                                          <b>SE Comments:</b>{" "}
                                          {review.se_comments}
                                        </p>
                                      )}
                                    </div>
                                  </div>

                                  <h3 className="text-center">Assignments:</h3>
                                  {review.assign_data.map((assign) => (
                                    <div
                                      key={assign.assign_id}
                                      className="assign-card"
                                    >
                                      <div className="row bg-dark">
                                        <div className="col-md-6">
                                          <p>
                                            <b>Reviewer:</b> {assign.rev_fname}{" "}
                                            {assign.rev_lname}
                                          </p>
                                        </div>
                                        <div className="col-md-6">
                                          <p>
                                            <b>Affiliation:</b>{" "}
                                            {assign.rev_affiliation}
                                          </p>
                                        </div>
                                      </div>
                                      <div className="row">
                                        <div className="col-sm-6">
                                          <p>
                                            <b>
                                              Do you want get credit for
                                              reviewing this manuscript?
                                            </b>{" "}
                                            ({assign.paid})
                                          </p>
                                        </div>
                                        <div className="col-sm-6">
                                          <p>
                                            <b>
                                              Subjects and contents are suitable
                                              for publications in the IJAB?
                                            </b>{" "}
                                            ({assign.q1})
                                          </p>
                                        </div>
                                        <div className="col-sm-6">
                                          <p>
                                            <b>
                                              Novelty of results is appropriate?
                                            </b>{" "}
                                            ({assign.q2})
                                          </p>
                                        </div>
                                        <div className="col-sm-6">
                                          <p>
                                            <b>Conclusions are well proven?</b>{" "}
                                            ({assign.q3})
                                          </p>
                                        </div>
                                        <div className="col-sm-6">
                                          <p>
                                            <b>Title is suitable?</b> (
                                            {assign.q4})
                                          </p>
                                        </div>
                                        <div className="col-sm-6">
                                          <p>
                                            <b>
                                              Number and quality of references
                                              are appropriate?
                                            </b>{" "}
                                            ({assign.q5})
                                          </p>
                                        </div>
                                        <div className="col-sm-6">
                                          <p>
                                            <b>
                                              The linguistic quality of paper is
                                              good?
                                            </b>{" "}
                                            ({assign.q6})
                                          </p>
                                        </div>
                                        <div className="col-sm-6">
                                          <p>
                                            <b>
                                              Reference is provided where data
                                              are reported?
                                            </b>{" "}
                                            ({assign.q7})
                                          </p>
                                        </div>
                                      </div>
                                      <div className="row">
                                        <div className="col-md-12">
                                          {assign.ex_co && (
                                            <p>
                                              <b>Comments:</b> {assign.ex_co}
                                            </p>
                                          )}
                                          {assign.reply_file_path && (
                                            <p>
                                              <b>Reviewer Reply File:</b>
                                              <a
                                                href={`${
                                                  import.meta.env.VITE_MAIN_URL
                                                }/downloadRevReply/${
                                                  assign.reply_file_path
                                                }`}
                                                download={
                                                  assign.reply_file_path
                                                }
                                                rel="noreferrer"
                                                target="_blank"
                                                style={{ color: "#000000" }}
                                              >
                                                {" "}
                                                {assign.reply_file_path}
                                              </a>
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                      <hr />
                                    </div>
                                  ))}
                                </div>
                              ))}
                            </>
                          )}
                        </div>
                      </DialogContent>
                      <DialogActions>
                        <Button onClick={repModalClose} color="primary">
                          Cancel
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
                            <TableCell style={{ width: 10 }}>File</TableCell>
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
                                <br />
                                <span
                                  className="text-info all-icon"
                                  onClick={() =>
                                    repModalShow(
                                      row.manuId,
                                      row.manuFileId,
                                      row.manuTitle,
                                      row.manuYear,
                                      row.manuPno
                                    )
                                  }
                                >
                                  Decision
                                </span>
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
                                <br />
                                <strong className="text-info">
                                  <a href={"mailto:" + row.manuUserEmail}>
                                    {row.manuUserEmail}
                                    {" *"}
                                  </a>
                                </strong>
                              </TableCell>
                              <TableCell style={{ width: 10 }}>
                                <a
                                  href={`${
                                    import.meta.env.VITE_MAIN_URL
                                  }/downloadReply/${row.manuSeFile}`}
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
                                  </div>
                                ))}
                              </TableCell>

                              <TableCell style={{ width: 20 }}>
                                {loggedUserType === "EO" ? (
                                  <></>
                                ) : (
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
                                      {row.manuSeAccept == "no" ? (
                                        <>
                                          <MenuItem
                                            onClick={() =>
                                              handleReturnToAuthor(row)
                                            }
                                          >
                                            Accept rejection
                                          </MenuItem>
                                        </>
                                      ) : (
                                        <>
                                          <MenuItem
                                            onClick={() =>
                                              acceptManuscript(row)
                                            }
                                          >
                                            Accept Manuscript
                                          </MenuItem>
                                        </>
                                      )}

                                      <MenuItem
                                        onClick={() => handleRetToInitial(row)}
                                      >
                                        Return for Again Process
                                      </MenuItem>
                                    </Menu>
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

export default SeProManuscripts;
