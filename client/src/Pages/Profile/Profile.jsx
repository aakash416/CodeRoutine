import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import WorkHistoryRoundedIcon from "@mui/icons-material/WorkHistoryRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import FolderOpenRoundedIcon from "@mui/icons-material/FolderOpenRounded";
import PsychologyRoundedIcon from "@mui/icons-material/PsychologyRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";
import { fetchUserProfile } from "../../features/profile/profileActions";
import {
  selectProfileLoading,
  selectProfileError,
} from "../../features/profile/profileSlice";
import ProblemsSolved from "./ProblemsSolved";
import Skills from "./Skills";
import SocialLinks from "./SocialLinks/SocialLinks";
import PersonalInformation from "./PersonalInformation/PersonalInformation";
import Training from "./Training/Training";
import Project from "./Project/Project";
import Education from "./Education/Education";
import Experience from "./Experience/Experience";
import { ContextStore } from "../../Context/ContextStore";

const Profile = () => {
  const dispatch = useDispatch();
  const { id: userName } = useParams();
  const navigate = useNavigate();
  const userProfile = useSelector((state) => state.profile.userProfile);
  const loading = useSelector(selectProfileLoading);
  const error = useSelector(selectProfileError);
  const { userData } = ContextStore();
  const isProfileLoading = loading || (!error && String(userProfile?.userName || "").toLowerCase() !== String(userName || "").toLowerCase());

  useEffect(() => {
    document.title = "CodeRoutine | Profile";
    dispatch(fetchUserProfile(userName));
  }, [dispatch, userName]);

  const isOwnProfile = Boolean(
    userData?._id && userProfile?._id && userData._id === userProfile._id
  );

  const hasSocialLinks = (socialLinks) => {
    if (!socialLinks) return false;
    const { linkedin, github, x, blog, portfolio, additional } = socialLinks;
    return Boolean(
      linkedin ||
        github ||
        x ||
        blog ||
        portfolio ||
        (Array.isArray(additional) && additional.length > 0)
    );
  };

  const renderSection = (Component, condition, id) => {
    if (!isOwnProfile && !condition) return null;
    return (
      <Paper
        key={id}
        id={id}
        component="section"
        elevation={0}
        sx={{
          p: { xs: 2, sm: 2.75, md: 3.25 },
          border: 1,
          borderColor: "divider",
          borderRadius: { xs: 3, md: 3.5 },
          bgcolor: "background.paper",
          scrollMarginTop: 24,
        }}
      >
        <Component userProfile={userProfile} />
      </Paper>
    );
  };

  if (isProfileLoading) {
    return (
      <Box component="main" sx={{ minHeight: "100%", py: { xs: 3, md: 6 }, bgcolor: "background.default" }}>
        <Container maxWidth="lg">
          <Paper elevation={0} sx={{ overflow: "hidden", border: 1, borderColor: "divider", borderRadius: 4, bgcolor: "background.paper" }}>
            <Skeleton variant="rectangular" height={180} />
            <Box sx={{ p: { xs: 2.5, sm: 4 } }}>
              <Skeleton variant="circular" width={104} height={104} sx={{ mt: -8, border: "4px solid", borderColor: "background.paper" }} />
              <Skeleton width="38%" height={44} sx={{ mt: 1 }} />
              <Skeleton width="58%" height={28} />
            </Box>
          </Paper>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {[1, 2, 3].map((item) => (
              <Grid item xs={12} key={item}>
                <Skeleton variant="rounded" height={150} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    );
  }

  if (error || !userProfile) {
    return (
      <Box component="main" sx={{ minHeight: "100%", py: { xs: 4, md: 8 }, bgcolor: "background.default" }}>
        <Container maxWidth="md">
          <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 4 }, border: 1, borderColor: "divider", borderRadius: 4, bgcolor: "background.paper" }}>
            <Alert severity={error ? "error" : "info"} sx={{ mb: 2 }}>
              {error
                ? "We couldn’t load this profile. " + (typeof error === "string" ? error : error?.message || "")
                : "This profile could not be found."}
            </Alert>
            <Button component={RouterLink} to="/explore" endIcon={<ArrowForwardRoundedIcon />}>
              Explore CodeRoutine
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  const sectionLinks = [
    { id: "experience", label: "Experience", icon: <WorkHistoryRoundedIcon />, hasContent: userProfile?.experience?.length > 0 },
    { id: "education", label: "Education", icon: <SchoolRoundedIcon />, hasContent: userProfile?.education?.length > 0 },
    { id: "training", label: "Training", icon: <AutoAwesomeRoundedIcon />, hasContent: userProfile?.training?.length > 0 },
    { id: "projects", label: "Projects", icon: <FolderOpenRoundedIcon />, hasContent: userProfile?.project?.length > 0 },
    { id: "skills", label: "Skills", icon: <PsychologyRoundedIcon />, hasContent: userProfile?.skills?.length > 0 },
  ].filter((section) => isOwnProfile || section.hasContent);

  const stats = [
    { label: "Problems solved", value: userProfile?.profile?.problemsSolved?.total || 0, color: "primary.main" },
    { label: "Experience", value: userProfile?.experience?.length || 0, color: "success.main" },
    { label: "Projects", value: userProfile?.project?.length || 0, color: "secondary.main" },
    { label: "Skills", value: userProfile?.skills?.length || 0, color: "warning.main" },
  ];

  return (
    <Box component="main" sx={{ minHeight: "100%", py: { xs: 2.5, sm: 4, md: 6 }, bgcolor: "background.default", color: "text.primary" }}>
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            overflow: "hidden",
            mb: 2.5,
            border: 1,
            borderColor: "divider",
            borderRadius: { xs: 3, md: 4 },
            bgcolor: "background.paper",
          }}
        >
          <Box
            sx={{
              position: "relative",
              height: { xs: 132, sm: 165, md: 190 },
              background: "linear-gradient(120deg, #17213b 0%, #315184 58%, #5b64a9 100%)",
              "&::after": {
                content: '""',
                position: "absolute",
                width: { xs: 190, md: 300 },
                height: { xs: 190, md: 300 },
                right: { xs: -70, md: "12%" },
                top: { xs: -115, md: -190 },
                border: "1px solid rgba(255,255,255,.18)",
                borderRadius: "50%",
                boxShadow: "0 0 0 38px rgba(255,255,255,.035), 0 0 0 78px rgba(255,255,255,.025)",
                pointerEvents: "none",
              },
            }}
          >
            {isOwnProfile && (
              <Button
                component={RouterLink}
                to={"/profile/resume/" + userProfile.userName}
                state={{ userProfile }}
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  position: "absolute",
                  zIndex: 1,
                  top: { xs: 1.5, sm: 2.5 },
                  right: { xs: 1.5, sm: 2.5 },
                  bgcolor: "rgba(255,255,255,.95)",
                  color: "#202b49",
                  fontWeight: 800,
                  "&:hover": { bgcolor: "#fff" },
                }}
              >
                Resume
              </Button>
            )}
          </Box>

          <PersonalInformation userProfile={userProfile} />

          <Box sx={{ px: { xs: 2, sm: 3, md: 4 }, pb: { xs: 2.5, sm: 3, md: 4 } }}>
            <Grid container spacing={1.25}>
              {stats.map((stat) => (
                <Grid item xs={6} sm={3} key={stat.label}>
                  <Paper elevation={0} sx={{ height: "100%", p: { xs: 1.5, sm: 2 }, border: 1, borderColor: "divider", borderRadius: 2.5, bgcolor: "background.default" }}>
                    <Typography sx={{ fontSize: { xs: "1.4rem", sm: "1.7rem" }, lineHeight: 1.1, fontWeight: 850, color: stat.color }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block", lineHeight: 1.35 }}>
                      {stat.label}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Paper>

        {(sectionLinks.length > 0 || isOwnProfile || hasSocialLinks(userProfile?.socialLinks) || userProfile?.profile?.problemsSolved) && (
          <Stack
            component="nav"
            aria-label="Profile sections"
            direction="row"
            spacing={1}
            sx={{ mb: 2.5, overflowX: "auto", pb: 0.5, "&::-webkit-scrollbar": { display: "none" } }}
          >
            {sectionLinks.map((section) => (
              <Chip
                key={section.id}
                component="a"
                href={"#" + section.id}
                clickable
                icon={section.icon}
                label={section.label}
                variant="outlined"
                sx={{ flexShrink: 0, bgcolor: "background.paper", borderColor: "divider", fontWeight: 700 }}
              />
            ))}
            {(isOwnProfile || userProfile?.profile?.problemsSolved) && (
              <Chip component="a" href="#problems-solved" clickable icon={<AssessmentRoundedIcon />} label="Problem stats" variant="outlined" sx={{ flexShrink: 0, bgcolor: "background.paper", borderColor: "divider", fontWeight: 700 }} />
            )}
            {(isOwnProfile || hasSocialLinks(userProfile?.socialLinks)) && (
              <Chip component="a" href="#social-links" clickable icon={<PublicRoundedIcon />} label="Links" variant="outlined" sx={{ flexShrink: 0, bgcolor: "background.paper", borderColor: "divider", fontWeight: 700 }} />
            )}
          </Stack>
        )}

        <Stack spacing={2}>
          {renderSection(Experience, userProfile?.experience?.length > 0, "experience")}
          {renderSection(Education, userProfile?.education?.length > 0, "education")}
          {renderSection(Training, userProfile?.training?.length > 0, "training")}
          {renderSection(Project, userProfile?.project?.length > 0, "projects")}
          {renderSection(Skills, userProfile?.skills?.length > 0, "skills")}
          {renderSection(SocialLinks, hasSocialLinks(userProfile?.socialLinks), "social-links")}
          {renderSection(ProblemsSolved, true, "problems-solved")}
        </Stack>
      </Container>
    </Box>
  );
};

export default Profile;
