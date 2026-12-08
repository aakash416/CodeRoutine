import React from "react";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import { Link as RouterLink } from "react-router-dom";

const coverGradients = [
  "linear-gradient(135deg, #263b72 0%, #6676d4 100%)",
  "linear-gradient(135deg, #176a68 0%, #46b39d 100%)",
  "linear-gradient(135deg, #783d67 0%, #cf7190 100%)",
  "linear-gradient(135deg, #8b5627 0%, #e2a44a 100%)",
];

const CourseCard = ({ course, index = 0 }) => {
  const topics = Array.isArray(course?.topics) ? course.topics : [];
  const gradient = coverGradients[index % coverGradients.length];
  const updatedAt = course?.updatedAt || course?.createdAt;
  const date = updatedAt ? new Date(updatedAt) : null;
  const validDate = date && Number.isFinite(date.getTime());
  const coursePath = "/courses/" + course?._id;

  return (
    <Card
      component="article"
      elevation={0}
      sx={{
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        height: "100%",
        border: 1,
        borderColor: "divider",
        borderRadius: 4,
        bgcolor: "background.paper",
        overflow: "hidden",
        transition: "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: "primary.light",
          boxShadow: "0 18px 38px rgba(22, 34, 65, .12)",
        },
        "&:focus-within": {
          outline: "3px solid",
          outlineColor: "primary.main",
          outlineOffset: 2,
        },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover": { transform: "none" },
        },
      }}
    >
      <CardActionArea
        component={RouterLink}
        to={coursePath}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          flexGrow: 1,
          color: "inherit",
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "grid",
            placeItems: "center",
            overflow: "hidden",
            minHeight: { xs: 150, sm: 165 },
            width: "100%",
            color: "white",
            background: gradient,
            "&::before": {
              content: '""',
              position: "absolute",
              width: 180,
              height: 180,
              right: -70,
              top: -95,
              border: "1px solid rgba(255,255,255,.25)",
              borderRadius: "50%",
              boxShadow: "0 0 0 26px rgba(255,255,255,.06), 0 0 0 54px rgba(255,255,255,.04)",
            },
          }}
        >
          <AutoStoriesRoundedIcon sx={{ position: "absolute", left: 18, top: 18, opacity: 0.8 }} />
          <Typography
            sx={{
              position: "relative",
              zIndex: 1,
              px: 3,
              textAlign: "center",
              fontSize: { xs: "1.45rem", sm: "1.7rem" },
              lineHeight: 1.2,
              fontWeight: 850,
              letterSpacing: "-.035em",
            }}
          >
            {course?.title || "Learning path"}
          </Typography>
        </Box>

        <CardContent sx={{ width: "100%", flexGrow: 1, p: 2.5 }}>
          <Typography
            component="h3"
            sx={{
              fontSize: "1.08rem",
              fontWeight: 800,
              lineHeight: 1.35,
              color: "text.primary",
            }}
          >
            {course?.title || "Untitled course"}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 0.9,
              lineHeight: 1.65,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              minHeight: "4.8em",
              overflowWrap: "anywhere",
            }}
          >
            {course?.description || "Open the course to explore its lessons."}
          </Typography>
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ mt: 1.75, color: "text.secondary" }}
          >
            <AutoStoriesRoundedIcon sx={{ fontSize: 17 }} />
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              {topics.length} {topics.length === 1 ? "lesson" : "lessons"}
            </Typography>
            {validDate && (
              <>
                <AccessTimeRoundedIcon sx={{ ml: 1, fontSize: 16 }} />
                <Typography variant="caption">
                  Updated {date.toLocaleDateString(undefined, { month: "short", year: "numeric" })}
                </Typography>
              </>
            )}
          </Stack>
          {topics.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mt: 1.5 }}>
              {topics.slice(0, 2).map((topic) => (
                <Chip
                  key={topic?.topicId || topic?.title}
                  label={topic?.title || "Lesson"}
                  size="small"
                  sx={{
                    maxWidth: "100%",
                    bgcolor: "action.hover",
                    color: "text.secondary",
                    fontWeight: 650,
                    "& .MuiChip-label": {
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    },
                  }}
                />
              ))}
              {topics.length > 2 && (
                <Typography variant="caption" sx={{ color: "text.secondary", alignSelf: "center" }}>
                  +{topics.length - 2}
                </Typography>
              )}
            </Box>
          )}
        </CardContent>
      </CardActionArea>
      <CardActions sx={{ px: 2.5, pb: 2.25, pt: 0 }}>
        <Button
          component={RouterLink}
          to={coursePath}
          fullWidth
          variant="contained"
          endIcon={<ArrowForwardRoundedIcon />}
          sx={{ justifyContent: "space-between", borderRadius: 2.5, py: 1, fontWeight: 750 }}
        >
          View course
        </Button>
      </CardActions>
    </Card>
  );
};

export default CourseCard;
