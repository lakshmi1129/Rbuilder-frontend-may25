import { RiFileEditLine } from "react-icons/ri";
import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import { Stack } from "@mui/material";
import { useState } from "react";
import { getResumeEditHistoryAPI, updateHistoryAPI } from "../services/allAPIs";
import { useEffect } from "react";
import Swal from "sweetalert2";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  maxHeight: "80vh",
  overflowY: "auto",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

const Edit = ({ resumeId , onUpdate}) => {
  console.log(resumeId);

  const [resumeDetails, setResumeDetails] = useState({
    personalData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phoneNumber: "",
      gitHub: "",
      linkedIn: "",
      portfolio: "",
    },
    education: {
      course: "",
      college: "",
      university: "",
      year: "",
    },
    experience: {
      jobRole: "",
      company: "",
      location: "",
      duration: "",
    },
    skills: [],
    summary: "",
  });

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    getResume();
  }, [resumeId]);

  const getResume = async () => {
    const result = await getResumeEditHistoryAPI(resumeId);
    console.log(result.data);
    setResumeDetails(result.data);
  };

  const updateResume = async () => {
    try {
      const result = await updateHistoryAPI(resumeId, resumeDetails);
      console.log(result.status);
      if (result.status == 200) {
        Swal.fire({
          title: "Success!",
          text: "Resume Updated Successfully",
          icon: "success",
          confirmButtonText: "Back",
        });
        handleClose()
        onUpdate(result.data)
      }else{
        Swal.fire({
                title: "Error!",
                text: "Error",
                icon: "error",
                confirmButtonText: "Back",
              });
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleAddSkill = () => {
    if (newSkill) {
      setResumeDetails((prevDetails) => ({
        ...prevDetails,
        skills: [...prevDetails.skills, newSkill],
      }));
      setNewSkill("");
    }
  };

  return (
    <div>
      <Button onClick={handleOpen}>
        <RiFileEditLine className="fs-3" />{" "}
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Personal Details</h3>
              <div className="d-flex row p-3">
                <TextField
                  id="standard-basic"
                  label="Full Name"
                  variant="standard"
                  value={resumeDetails?.personalData?.name}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      personalData: {
                        ...resumeDetails.personalData,
                        name: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="Job title"
                  variant="standard"
                  value={resumeDetails?.personalData?.jobTitle}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      personalData: {
                        ...resumeDetails.personalData,
                        jobTitle: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="Location"
                  variant="standard"
                  value={resumeDetails?.personalData?.location}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      personalData: {
                        ...resumeDetails.personalData,
                        location: e.target.value,
                      },
                    })
                  }
                />
              </div>
            </div>
            <div>
              <h3>Contact Details</h3>
              <div className="d-flex row p-3">
                <TextField
                  id="standard-basic"
                  label="Email"
                  variant="standard"
                  value={resumeDetails?.personalData?.email}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      personalData: {
                        ...resumeDetails.personalData,
                        email: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="Phone Number"
                  variant="standard"
                  value={resumeDetails?.personalData?.phoneNumber}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      personalData: {
                        ...resumeDetails.personalData,
                        phoneNumber: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="Github Profile Link"
                  variant="standard"
                  value={resumeDetails?.personalData?.gitHub}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      personalData: {
                        ...resumeDetails.personalData,
                        gitHub: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="Linkedin Profile Link"
                  variant="standard"
                  value={resumeDetails?.personalData?.linkedIn}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      personalData: {
                        ...resumeDetails.personalData,
                        linkedIn: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="Portfolio Link"
                  variant="standard"
                  value={resumeDetails?.personalData?.portfolio}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      personalData: {
                        ...resumeDetails.personalData,
                        portfolio: e.target.value,
                      },
                    })
                  }
                />
              </div>
            </div>
            <div>
              <h3>Educational Details</h3>
              <div className="d-flex row p-3">
                <TextField
                  id="standard-basic"
                  label="Course Name"
                  variant="standard"
                  value={resumeDetails?.education?.course}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      education: {
                        ...resumeDetails.education,
                        course: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="College Name"
                  variant="standard"
                  value={resumeDetails?.education?.college}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      education: {
                        ...resumeDetails.education,
                        college: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="University"
                  variant="standard"
                  value={resumeDetails?.education?.university}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      education: {
                        ...resumeDetails.education,
                        university: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="Year of passout"
                  variant="standard"
                  value={resumeDetails?.education?.year}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      education: {
                        ...resumeDetails.education,
                        year: e.target.value,
                      },
                    })
                  }
                />
              </div>
            </div>
            <div>
              <h3>Professional Details</h3>
              <div className="d-flex row p-3">
                <TextField
                  id="standard-basic"
                  label="Job or Internship"
                  variant="standard"
                  value={resumeDetails?.experience?.jobRole}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      experience: {
                        ...resumeDetails.experience,
                        jobRole: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label=" Company Name"
                  variant="standard"
                  value={resumeDetails?.experience?.company}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      experience: {
                        ...resumeDetails.experience,
                        company: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="Location"
                  variant="standard"
                  value={resumeDetails?.experience?.location}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      experience: {
                        ...resumeDetails.experience,
                        location: e.target.value,
                      },
                    })
                  }
                />
                <TextField
                  id="standard-basic"
                  label="Duration"
                  variant="standard"
                  value={resumeDetails?.experience?.duration}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      experience: {
                        ...resumeDetails.experience,
                        duration: e.target.value,
                      },
                    })
                  }
                />
              </div>
            </div>
            {/* Skills */}
            <h3>Skills</h3>
            <Box sx={{ width: "100%" }}>
              <Stack spacing={2}>
                <TextField
                  id="add-skill"
                  label="Add Skill"
                  variant="standard"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                />
                <Button variant="text" onClick={handleAddSkill}>
                  Add
                </Button>
              </Stack>
              <div>
                <h5>Selected Skills:</h5>
                {resumeDetails?.skills?.length > 0
                  ? resumeDetails.skills.map((item, index) => (
                      <Button key={index} variant="outlined" size="small">
                        {item}
                      </Button>
                    ))
                  : ""}
              </div>
            </Box>
            <div>
              <h3>Professional Summary</h3>
              <div className="d-flex row p-3">
                <TextField
                  id="standard-multiline-static"
                  label="Write a short summary of yourself"
                  multiline
                  rows={4}
                  defaultValue="I'm a proffessional Full_Stack Developer with hands-on experience in react,Node,...."
                  variant="standard"
                  value={resumeDetails?.summary}
                  onChange={(e) =>
                    setResumeDetails({
                      ...resumeDetails,
                      summary: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </Typography>
          <Button onClick={updateResume}>Update</Button>
        </Box>
      </Modal>
    </div>
  );
};

export default Edit;
