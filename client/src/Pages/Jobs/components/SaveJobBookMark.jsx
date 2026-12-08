import { IconButton } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleSavedJob } from "../../../features/jobs/jobActions";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";

const SaveJobBookMark = ({ jobId }) => {
  const dispatch = useDispatch();
  const isSaved = useSelector((state) =>
    state.jobs.jobs.find((job) => job._id === jobId)?.saved
  );

  const toggleSaveStatus = (event) => {
    event.stopPropagation();
    if (jobId) dispatch(toggleSavedJob(jobId));
  };

  return (
    <IconButton
      onClick={toggleSaveStatus}
      disabled={!jobId}
      color={isSaved ? "primary" : "default"}
      aria-label={isSaved ? "Remove saved job" : "Save job"}
      aria-pressed={Boolean(isSaved)}
    >
      {isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
    </IconButton>
  );
};

export default SaveJobBookMark;
