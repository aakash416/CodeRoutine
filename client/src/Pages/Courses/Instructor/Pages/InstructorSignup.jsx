import React, { useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";

const benefits = [
  {
    icon: <PublicRoundedIcon />,
    title: "Reach curious learners",
    description: "Share practical knowledge with people building their next skill.",
  },
  {
    icon: <ScheduleRoundedIcon />,
    title: "Teach on your terms",
    description: "Create a learning experience that fits your schedule and style.",
  },
  {
    icon: <WorkspacePremiumRoundedIcon />,
    title: "Build your reputation",
    description: "Turn your experience into clear, useful learning resources.",
  },
];

const InstructorSignup = () => {
  const signupSectionRef = useRef(null);
  const [showFormNotice, setShowFormNotice] = useState(false);

  React.useEffect(() => {
    document.title = "CodeRoutine | Teach with us";
  }, []);

  const scrollToSignup = () => {
    signupSectionRef.current?.scrollIntoView({
      behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setShowFormNotice(true);
  };

  return (
    <Box component="main" sx={{ bgcolor: "background.default", color: "text.primary", pb: { xs: 6, md: 9 } }}>
      <Box
        component="section"
        aria-labelledby="instructor-hero-title"
        sx={{
          position: "relative",
          overflow: "hidden",
          color: "#fff",
          background: "linear-gradient(125deg, #101a30 0%, #18365a 58%, #176077 100%)",
          "&::after": {
            content: '""',
            position: "absolute",
            width: { xs: 240, md: 420 },
            height: { xs: 240, md: 420 },
            top: { xs: -140, md: -250 },
            right: { xs: -120, md: "8%" },
            border: "1px solid rgba(255,255,255,.14)",
            borderRadius: "50%",
            boxShadow: "0 0 0 42px rgba(255,255,255,.035), 0 0 0 88px rgba(255,255,255,.025)",
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: { xs: 6, sm: 8, md: 10 } }}>
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
            <Grid item xs={12} md={7}>
              <Stack spacing={2.5} sx={{ maxWidth: 680 }}>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ color: "#d7f58b" }}>
                  <AutoAwesomeRoundedIcon fontSize="small" />
                  <Typography variant="overline" sx={{ fontWeight: 800, letterSpacing: ".12em" }}>
                    TEACH WITH CODEROUTINE
                  </Typography>
                </Stack>
                <Typography
                  id="instructor-hero-title"
                  component="h1"
                  sx={{
                    fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                    lineHeight: 1.04,
                    fontWeight: 850,
                    letterSpacing: "-.055em",
                  }}
                >
                  Turn what you know into what others can learn.
                </Typography>
                <Typography sx={{ maxWidth: 600, color: "rgba(235,243,255,.78)", fontSize: { xs: "1rem", sm: "1.12rem" }, lineHeight: 1.75 }}>
                  Create thoughtful courses, share real-world experience, and help learners move forward in their careers.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ pt: 0.5 }}>
                  <Button
                    onClick={scrollToSignup}
                    variant="contained"
                    endIcon={<ArrowForwardRoundedIcon />}
                    sx={{
                      minHeight: 48,
                      px: 2.25,
                      color: "#172238",
                      bgcolor: "#d7f58b",
                      borderRadius: 2.5,
                      fontWeight: 800,
                      "&:hover": { bgcolor: "#e2ffa0" },
                    }}
                  >
                    Share your interest
                  </Button>
                  <Button
                    href="#teaching-benefits"
                    variant="outlined"
                    sx={{
                      minHeight: 48,
                      px: 2.25,
                      color: "#fff",
                      borderColor: "rgba(255,255,255,.4)",
                      borderRadius: 2.5,
                      "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,.08)" },
                    }}
                  >
                    Why teach here?
                  </Button>
                </Stack>
              </Stack>
            </Grid>
            <Grid item xs={12} md={5}>
              <Paper
                elevation={0}
                sx={{
                  maxWidth: 440,
                  ml: { md: "auto" },
                  p: { xs: 2.5, sm: 3 },
                  border: "1px solid rgba(255,255,255,.16)",
                  borderRadius: 4,
                  color: "#fff",
                  bgcolor: "rgba(10,20,38,.52)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <Box sx={{ display: "grid", placeItems: "center", width: 48, height: 48, borderRadius: 2.5, color: "#d7f58b", bgcolor: "rgba(215,245,139,.12)" }}>
                  <GroupsRoundedIcon />
                </Box>
                <Typography sx={{ mt: 2, fontSize: "1.25rem", fontWeight: 800 }}>
                  Teach with purpose
                </Typography>
                <Typography sx={{ mt: 0.8, color: "rgba(235,243,255,.74)", lineHeight: 1.7 }}>
                  Help turn hard-won skills into practical lessons learners can use.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container
        id="teaching-benefits"
        component="section"
        maxWidth="lg"
        sx={{ py: { xs: 5, md: 7 } }}
        aria-labelledby="benefits-title"
      >
        <Box sx={{ mb: 3 }}>
          <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 800, letterSpacing: ".14em" }}>
            A BETTER WAY TO SHARE
          </Typography>
          <Typography
            id="benefits-title"
            component="h2"
            sx={{ mt: 0.5, fontSize: "clamp(1.8rem, 4vw, 2.5rem)", lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.04em" }}
          >
            Why teach with CodeRoutine?
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.8, maxWidth: 620, lineHeight: 1.65 }}>
            Bring your experience to a learning community focused on consistent, practical growth.
          </Typography>
        </Box>
        <Grid container spacing={2}>
          {benefits.map((benefit) => (
            <Grid item xs={12} sm={6} md={4} key={benefit.title}>
              <Paper
                elevation={0}
                sx={{
                  height: "100%",
                  p: { xs: 2.25, sm: 2.5 },
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 3,
                  bgcolor: "background.paper",
                  transition: "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
                  "&:hover": { transform: "translateY(-4px)", borderColor: "primary.main", boxShadow: "0 14px 30px rgba(0,0,0,.1)" },
                  "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } },
                }}
              >
                <Box sx={{ display: "grid", placeItems: "center", width: 46, height: 46, mb: 2, borderRadius: 2.5, color: "primary.main", bgcolor: "action.hover" }}>
                  {benefit.icon}
                </Box>
                <Typography component="h3" sx={{ fontWeight: 800 }}>{benefit.title}</Typography>
                <Typography color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.65 }}>
                  {benefit.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container
        maxWidth="md"
        ref={signupSectionRef}
        sx={{ scrollMarginTop: 24 }}
      >
        <Paper
          component="section"
          elevation={0}
          aria-labelledby="instructor-form-title"
          sx={{
            p: { xs: 2.25, sm: 3.5, md: 4.5 },
            border: 1,
            borderColor: "divider",
            borderRadius: { xs: 3, md: 4 },
            bgcolor: "background.paper",
          }}
        >
          <Box sx={{ maxWidth: 680, mx: "auto" }}>
            <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 800, letterSpacing: ".14em" }}>
              GET STARTED
            </Typography>
            <Typography
              id="instructor-form-title"
              component="h2"
              sx={{ mt: 0.5, fontSize: "clamp(1.7rem, 4vw, 2.35rem)", lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.04em" }}
            >
              Tell us about your teaching experience
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.8, mb: 3, lineHeight: 1.65 }}>
              Share a few details so we can understand your background and the topics you would like to teach.
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField label="Full name" name="fullName" autoComplete="name" fullWidth required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField label="Email address" name="email" type="email" autoComplete="email" fullWidth required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField label="Mobile number" name="phone" type="tel" autoComplete="tel" fullWidth required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField label="Company or organization" name="company" autoComplete="organization" fullWidth required />
                </Grid>
                <Grid item xs={12}>
                  <TextField label="Current role or designation" name="designation" autoComplete="organization-title" fullWidth required />
                </Grid>
              </Grid>

              <Stack direction={{ xs: "column-reverse", sm: "row" }} alignItems={{ xs: "stretch", sm: "center" }} justifyContent="space-between" spacing={1.5} sx={{ mt: 2.5 }}>
                <Typography variant="caption" color="text.secondary" sx={{ maxWidth: 390, lineHeight: 1.5 }}>
                  The instructor application isn’t connected to a submission service yet. This form won’t send or save your details.
                </Typography>
                <Button type="submit" variant="contained" size="large" endIcon={<ArrowForwardRoundedIcon />} sx={{ minHeight: 48, px: 2.5, borderRadius: 2.5, fontWeight: 800 }}>
                  Preview submission
                </Button>
              </Stack>
              {showFormNotice && (
                <Alert severity="info" sx={{ mt: 2 }}>
                  Your entries passed the browser’s required-field checks, but they haven’t been sent. Please check back when instructor applications are available.
                </Alert>
              )}
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default InstructorSignup;
