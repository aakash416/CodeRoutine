import React from "react";
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import CurrencyRupeeRoundedIcon from "@mui/icons-material/CurrencyRupeeRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import PsychologyRoundedIcon from "@mui/icons-material/PsychologyRounded";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import ReactTimeAgo from "react-time-ago";
import { Link } from "react-router-dom";
import SaveJobBookMark from "./components/SaveJobBookMark";
import ShareButtons from "../../Component/Shared/ShareButtons";

const formatDeadline = (deadline) => {
  if (!deadline) return null;
  const parsedDeadline = new Date(deadline);
  return Number.isNaN(parsedDeadline.getTime()) ? null : parsedDeadline;
};

const JobCard = ({ job }) => {
  const deadline = formatDeadline(job?.applicationDeadline);
  const isExpired = deadline ? deadline.getTime() < Date.now() : false;
  const postedDate = job?.postedOn ? new Date(job.postedOn) : null;
  const validPostedDate = postedDate && !Number.isNaN(postedDate.getTime());
  const jobUrl = new URL("/jobs/" + job?._id, window.location.origin).toString();

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5 },
        minWidth: 0,
        border: 1,
        borderColor: "divider",
        borderLeftWidth: { xs: 1, sm: 4 },
        borderLeftStyle: "solid",
        borderRadius: 3,
        bgcolor: "background.paper",
        transition: "border-color .2s ease, box-shadow .2s ease, transform .2s ease",
        "&:hover": {
          borderColor: "primary.main",
          borderLeftColor: { sm: "primary.main" },
          boxShadow: "0 14px 32px rgba(0,0,0,.14)",
          transform: "translateY(-2px)",
        },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover": { transform: "none" },
        },
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "stretch", sm: "flex-start" }}
        justifyContent="space-between"
        spacing={1.5}
      >
        <Box sx={{ minWidth: 0, flexGrow: 1 }}>
          <Stack
            direction={{ xs: "column-reverse", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={1}
          >
            {deadline && (
              <Chip
                label={isExpired ? "Applications closed" : "Open"}
                size="small"
                color={isExpired ? "default" : "success"}
                variant={isExpired ? "outlined" : "filled"}
                sx={{ fontWeight: 700 }}
              />
            )}
            <Typography
              component={Link}
              to={"/jobs/" + job?._id}
              variant="h6"
              sx={{
                minWidth: 0,
                color: "text.primary",
                fontWeight: 800,
                lineHeight: 1.25,
                textDecoration: "none",
                overflowWrap: "anywhere",
                "&:hover": { color: "primary.main" },
                "&:focus-visible": {
                  outline: "2px solid",
                  outlineColor: "primary.main",
                  outlineOffset: 3,
                },
              }}
            >
              {job?.title || "Untitled role"}
            </Typography>
          </Stack>
          <Typography sx={{ mt: 0.7, color: "text.secondary", fontWeight: 650 }}>
            {job?.company || "Company"}
          </Typography>
        </Box>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={{ xs: "flex-start", sm: "flex-end" }}
          sx={{ flexShrink: 0, ml: { sm: 1 } }}
        >
          <ShareButtons url={jobUrl} shareTitle={job?.title} description={job?.description} />
          <SaveJobBookMark jobId={job?._id} />
        </Stack>
      </Stack>

      <Stack
        direction="row"
        useFlexGap
        flexWrap="wrap"
        spacing={1}
        sx={{ mt: 2 }}
      >
        {job?.location && (
          <Chip
            icon={<LocationOnRoundedIcon />}
            label={job.location}
            size="small"
            variant="outlined"
            sx={{ maxWidth: "100%", "& .MuiChip-label": { overflow: "hidden", textOverflow: "ellipsis" } }}
          />
        )}
        {job?.employmentType && (
          <Chip
            icon={<BusinessCenterRoundedIcon />}
            label={job.employmentType}
            size="small"
            variant="outlined"
          />
        )}
        {job?.jobLevel && (
          <Chip
            icon={<WorkOutlineRoundedIcon />}
            label={job.jobLevel}
            size="small"
            variant="outlined"
          />
        )}
        {job?.salary ? (
          <Chip
            icon={<CurrencyRupeeRoundedIcon />}
            label={job.salary}
            size="small"
            variant="outlined"
            sx={{ fontWeight: 700 }}
          />
        ) : (
          <Chip
            icon={<CurrencyRupeeRoundedIcon />}
            label="Salary not specified"
            size="small"
            variant="outlined"
          />
        )}
      </Stack>

      {job?.description && (
        <Typography
          variant="body2"
          sx={{
            mt: 1.75,
            color: "text.secondary",
            lineHeight: 1.65,
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
            overflow: "hidden",
            overflowWrap: "anywhere",
          }}
        >
          {job.description}
        </Typography>
      )}

      {!!job?.skills?.length && (
        <Stack
          direction="row"
          alignItems="center"
          spacing={0.75}
          useFlexGap
          flexWrap="wrap"
          sx={{ mt: 1.5, minWidth: 0 }}
        >
          <PsychologyRoundedIcon fontSize="small" color="action" />
          {job.skills.slice(0, 5).map((skill, index) => (
            <Chip
              key={skill + "-" + index}
              label={skill}
              size="small"
              sx={{ bgcolor: "action.hover", color: "text.secondary" }}
            />
          ))}
          {job.skills.length > 5 && (
            <Typography variant="caption" color="text.secondary">
              +{job.skills.length - 5} more
            </Typography>
          )}
        </Stack>
      )}

      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "stretch", sm: "center" }}
        justifyContent="space-between"
        spacing={1.5}
        sx={{
          mt: 2,
          pt: 1.75,
          borderTop: 1,
          borderColor: "divider",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={0.75} sx={{ color: "text.secondary" }}>
          {validPostedDate ? (
            <>
              <CalendarMonthRoundedIcon fontSize="small" />
              <Typography variant="caption">
                <ReactTimeAgo date={postedDate.getTime()} locale="en-US" />
              </Typography>
            </>
          ) : (
            <Typography variant="caption">Posting date unavailable</Typography>
          )}
        </Stack>
        <Button
          component={Link}
          to={"/jobs/" + job?._id}
          variant="contained"
          endIcon={<ArrowForwardRoundedIcon />}
          sx={{
            alignSelf: { xs: "stretch", sm: "center" },
            minHeight: 42,
            px: 2,
            fontWeight: 700,
          }}
        >
          View role
        </Button>
      </Stack>
    </Paper>
  );
};

export default React.memo(JobCard);
