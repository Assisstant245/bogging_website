import * as React from "react";
import PropTypes from "prop-types";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import axios from "axios";

const fabStyle = {
  position: "fixed",
  bottom: 16,
  right: 16,
};

function ReviewerFAB({ specList, titleOptions, countryOptions }) {
  // const [open, setOpen] = React.useState(false);

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };

  // const handleClose = () => {
  //   setOpen(false);
  // };

  const [addModal, setAddModal] = React.useState(false);
  const [addTitle, setAddTitle] = React.useState("");
  const [addCountry, setAddCountry] = React.useState("");
  const [addSpecialization, setAddSpecialization] = React.useState("");
  const [addEmail, setAddEmail] = React.useState("");
  const [addFirstName, setAddFirstName] = React.useState("");
  const [addLastName, setAddLastName] = React.useState("");
  const [addAffiliation, setAddAffiliation] = React.useState("");
  const [addMobile, setAddMobile] = React.useState("");
  const [addPassword, setAddPassword] = React.useState("");
  const [addLoader, setAddLoader] = React.useState("");
  const handleAddReviewer = () => {
    setAddModal(true);
  };

  const handleCloseAddReviewer = () => {
    setAddModal(false);
    setAddTitle("");
    setAddCountry("");
    setAddSpecialization("");
    setAddEmail("");
    setAddFirstName("");
    setAddLastName("");
    setAddAffiliation("");
    setAddMobile("");
    setAddPassword("");
  };

  const handleAddFormSubmit = async () => {
    setAddLoader(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/addReviewer`, {
        title: addTitle,
        country: addCountry,
        fname: addFirstName,
        lname: addLastName,
        specialization: addSpecialization,
        affiliation: addAffiliation,
        mobile: addMobile,
        email: addEmail,
        password: addPassword,
      });
      handleCloseAddReviewer();
      alert("Reviewer Added Successfully.")
    } catch (error) {
      console.error("Error making reviewer:", error);
    } finally {
      setAddLoader(false);
    }
  };

  return (
    <Box
      sx={{
        position: "relative",
      }}
    >
      <Fab
        sx={fabStyle}
        color="primary"
        aria-label="add"
        onClick={handleAddReviewer}
      >
        <AddIcon />
      </Fab>
      <Dialog open={addModal} onClose={handleCloseAddReviewer}>
        <DialogTitle>Add Reviewer</DialogTitle>
        <DialogContent>
          <div className="row">
            <div className="col-md-4">
              <FormControl fullWidth size="small" margin="normal">
                <InputLabel>Title</InputLabel>
                <Select
                  value={addTitle}
                  onChange={(e) => setAddTitle(e.target.value)}
                >
                  {titleOptions.map((option) => (
                    <MenuItem key={option.id} value={option.id}>
                      {option.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
            <div className="col-md-8">
              <FormControl fullWidth size="small" margin="normal">
                <InputLabel>Country</InputLabel>
                <Select
                  value={addCountry}
                  onChange={(e) => setAddCountry(e.target.value)}
                >
                  {countryOptions.map((option) => (
                    <MenuItem key={option.id} value={option.id}>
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
              value={addSpecialization}
              onChange={(e) => setAddSpecialization(e.target.value)}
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
            value={addEmail}
            onChange={(e) => setAddEmail(e.target.value)}
          />
          <div className="row">
            <div className="col-md-6">
              <TextField
                fullWidth
                margin="normal"
                size="small"
                label="First Name"
                value={addFirstName}
                onChange={(e) => setAddFirstName(e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <TextField
                fullWidth
                margin="normal"
                size="small"
                label="Last Name"
                value={addLastName}
                onChange={(e) => setAddLastName(e.target.value)}
              />
            </div>
          </div>

          <TextField
            fullWidth
            margin="normal"
            size="small"
            label="Affiliation"
            value={addAffiliation}
            onChange={(e) => setAddAffiliation(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            size="small"
            label="Mobile"
            value={addMobile}
            onChange={(e) => setAddMobile(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            size="small"
            label="Password"
            value={addPassword}
            onChange={(e) => setAddPassword(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseAddReviewer} color="primary">
            Cancel
          </Button>
          <Button
            disabled={
              !addTitle ||
              !addCountry ||
              !addSpecialization ||
              !addEmail ||
              !addFirstName ||
              !addLastName ||
              !addAffiliation ||
              !addMobile ||
              !addPassword ||
              addLoader
            }
            onClick={handleAddFormSubmit}
            color="primary"
          >
            {addLoader ? "Submitting..." : "Submit"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

ReviewerFAB.propTypes = {
  specList: PropTypes.array.isRequired,
  titleOptions: PropTypes.array.isRequired,
  countryOptions: PropTypes.array.isRequired,
};

export default ReviewerFAB;
