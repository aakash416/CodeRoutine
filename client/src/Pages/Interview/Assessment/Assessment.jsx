import React from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ComputerRoundedIcon from "@mui/icons-material/ComputerRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import { Link as RouterLink } from "react-router-dom";
import { data } from "./data.js";

const formatIcons = [<ComputerRoundedIcon />, <CallRoundedIcon />, <GroupsRoundedIcon />];

const formatAttempts = (value) => {
  const count = Number(String(value || "").replace(/[^0-9]/g, ""));
  return Number.isFinite(count) ? count.toLocaleString() : value;
};

const Assessment = () => {
  const [selectedAssessment, setSelectedAssessment] = React.useState(null);

  React.useEffect(() => {
    document.title = "CodeRoutine | Mock Assessments";
  }, []);

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100%",
        pb: { xs: 6, md: 9 },
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Box
        component="section"
        aria-labelledby="assessment-title"
        sx={{
          position: "relative",
          overflow: "hidden",
          color: "#fff",
          background: "linear-gradient(125deg, #111a30 0%, #26375f 56%, #495295 100%)",
          "&::after": {
            content: '""',
            position: "absolute",
            width: { xs: 220, md: 390 },
            height: { xs: 220, md: 390 },
            right: { xs: -120, md: "8%" },
            top: { xs: -135, md: -235 },
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,.14)",
            boxShadow: "0 0 0 40px rgba(255,255,255,.035), 0 0 0 82px rgba(255,255,255,.025)",
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: { xs: 5, sm: 7, md: 9 } }}>
          <Grid container spacing={{ xs: 4, md: 5 }} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack spacing={2.25} sx={{ maxWidth: 700 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ color: "#dcdcff" }}>
                  <AssessmentRoundedIcon fontSize="small" />
                  <Typography variant="overline" sx={{ fontWeight: 800, letterSpacing: ".14em" }}>
                    INTERVIEW PRACTICE
                  </Typography>
                </Stack>
                <Typography
                  id="assessment-title"
                  component="h1"
                  sx={{
                    fontSize: "clamp(2.35rem, 6vw, 4.25rem)",
                    lineHeight: 1.04,
                    fontWeight: 850,
                    letterSpacing: "-.055em",
                  }}
                >
                  Prepare for the room before you enter it.
                </Typography>
                <Typography sx={{ maxWidth: 600, color: "rgba(255,255,255,.76)", fontSize: { xs: "1rem", sm: "1.12rem" }, lineHeight: 1.75 }}>
                  Explore online, phone, and onsite interview formats, and see how other candidates have performed.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ pt: 0.5 }}>
                  <Button
                    href="#assessment-library"
                    variant="contained"
                    endIcon={<ArrowForwardRoundedIcon />}
                    sx={{ minHeight: 48, px: 2.25, color: "#202349", bgcolor: "#e0deff", borderRadius: 2.5, fontWeight: 800, "&:hover": { bgcolor: "#f0efff" } }}
                  >
                    Explore formats
                  </Button>
                  <Button
                    component={RouterLink}
                    to="/interview/onlineinterview"
                    variant="outlined"
                    sx={{ minHeight: 48, px: 2.25, color: "#fff", borderColor: "rgba(255,255,255,.4)", borderRadius: 2.5, "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,.08)" } }}
                  >
                    Interview prep
                  </Button>
                </Stack>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{ maxWidth: 390, ml: { md: "auto" }, p: { xs: 2.5, sm: 3 }, border: "1px solid rgba(255,255,255,.16)", borderRadius: 4, color: "#fff", bgcolor: "rgba(11,19,39,.42)", backdropFilter: "blur(12px)" }}
              >
                <Stack direction="row" alignItems="center" spacing={1.25}>
                  <Box sx={{ display: "grid", placeItems: "center", flexShrink: 0, width: 46, height: 46, borderRadius: 2.5, color: "#dcdcff", bgcolor: "rgba(220,220,255,.12)" }}>
                    <AccessTimeRoundedIcon />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,.66)" }}>Choose your format</Typography>
                    <Typography sx={{ fontWeight: 800 }}>{data.length} ways to prepare</Typography>
                  </Box>
                </Stack>
                <Typography variant="body2" sx={{ mt: 2, color: "rgba(255,255,255,.74)", lineHeight: 1.65 }}>
                  Review the available practice formats and performance snapshots below.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container
        id="assessment-library"
        component="section"
        maxWidth="lg"
        sx={{ pt: { xs: 4, md: 6 }, scrollMarginTop: 24 }}
        aria-labelledby="assessment-library-title"
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "flex-end" }}
          justifyContent="space-between"
          spacing={1.5}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 800, letterSpacing: ".14em" }}>
              PICK A FORMAT
            </Typography>
            <Typography id="assessment-library-title" component="h2" sx={{ mt: 0.35, fontSize: "clamp(1.75rem, 4vw, 2.45rem)", lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.04em" }}>
              Mock assessment library
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.7 }}>
              Find a format that matches the interview you are preparing for.
            </Typography>
          </Box>
          <Chip icon={<PeopleAltRoundedIcon />} label={data.length + " formats"} variant="outlined" />
        </Stack>

        <Grid container spacing={2}>
          {data.map((info, index) => {
            const successRate = Number.parseFloat(info.SUCCESS) || 0;
            const attempted = formatAttempts(info.ATTEMPTED);
            return (
              <Grid item xs={12} sm={6} md={4} key={info.heading}>
                <Paper
                  elevation={0}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    minHeight: { xs: 290, md: 330 },
                    p: { xs: 2.5, sm: 3 },
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 3.5,
                    bgcolor: "background.paper",
                    transition: "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
                    "&:hover": { transform: "translateY(-4px)", borderColor: "primary.main", boxShadow: "0 16px 36px rgba(0,0,0,.12)" },
                    "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } },
                  }}
                >
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                    <Box sx={{ display: "grid", placeItems: "center", width: 48, height: 48, borderRadius: 2.5, color: index === 1 ? "secondary.main" : "primary.main", bgcolor: "action.hover" }}>
                      {formatIcons[index] || <AssessmentRoundedIcon />}
                    </Box>
                    <Chip label="PRACTICE FORMAT" size="small" variant="outlined" sx={{ fontWeight: 700, letterSpacing: ".04em" }} />
                  </Stack>

                  <Typography component="h3" sx={{ mt: 2.25, fontSize: "1.25rem", fontWeight: 850, letterSpacing: "-.02em" }}>
                    {info.heading.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.6 }}>
                    {info.subHeading}
                  </Typography>

                  <Box sx={{ mt: "auto", pt: 2.5 }}>
                    <Stack direction="row" justifyContent="space-between" spacing={1} sx={{ mb: 1.5 }}>
                      <Box>
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>Attempts</Typography>
                        <Typography sx={{ fontWeight: 800 }}>{attempted}</Typography>
                      </Box>
                      <Box sx={{ textAlign: "right" }}>
                        <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>Success rate</Typography>
                        <Typography sx={{ fontWeight: 800 }}>{info.SUCCESS}</Typography>
                      </Box>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(100, Math.max(0, successRate))}
                      aria-label={info.heading + " success rate"}
                      sx={{ height: 7, borderRadius: 5, bgcolor: "action.hover", "& .MuiLinearProgress-bar": { borderRadius: 5 } }}
                    />
                    <Button
                      fullWidth
                      onClick={() => setSelectedAssessment(info)}
                      endIcon={<ArrowForwardRoundedIcon />}
                      sx={{ mt: 2.25, minHeight: 44, justifyContent: "space-between", borderRadius: 2.5, fontWeight: 800 }}
                    >
                      View format
                    </Button>
                  </Box>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Container>

      <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 4 } }}>
        <Paper
          elevation={0}
          sx={{ p: { xs: 2.5, sm: 3.5 }, border: 1, borderColor: "divider", borderRadius: 3.5, bgcolor: "background.paper" }}
        >
          <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" spacing={2}>
            <Box>
              <Typography component="h2" sx={{ fontWeight: 800, fontSize: { xs: "1.1rem", sm: "1.25rem" } }}>
                Keep practicing between interviews
              </Typography>
              <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5 }}>
                Explore interview preparation resources and build confidence one topic at a time.
              </Typography>
            </Box>
            <Button component={RouterLink} to="/interview/onlineinterview" variant="contained" endIcon={<ArrowForwardRoundedIcon />} sx={{ minHeight: 44, flexShrink: 0, borderRadius: 2.5, fontWeight: 750 }}>
              Browse prep
            </Button>
          </Stack>
        </Paper>
      </Container>

      <Dialog
        open={Boolean(selectedAssessment)}
        onClose={() => setSelectedAssessment(null)}
        fullWidth
        maxWidth="sm"
        aria-labelledby="assessment-preview-title"
        PaperProps={{ sx: { borderRadius: { xs: 3, sm: 4 }, bgcolor: "background.paper" } }}
      >
        {selectedAssessment && (
          <>
            <DialogTitle id="assessment-preview-title" sx={{ pr: 6, fontWeight: 850 }}>
              Assessment format
            </DialogTitle>
            <DialogContent dividers>
              <Stack spacing={2}>
                <Box>
                  <Chip label={selectedAssessment.heading.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())} size="small" color="primary" variant="outlined" />
                  <Typography sx={{ mt: 1.25, fontWeight: 800, fontSize: "1.25rem" }}>
                    {selectedAssessment.subHeading}
                  </Typography>
                </Box>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Paper elevation={0} sx={{ p: 1.75, height: "100%", border: 1, borderColor: "divider", borderRadius: 2.5, bgcolor: "background.default" }}>
                      <Typography variant="caption" color="text.secondary">Attempts</Typography>
                      <Typography sx={{ mt: 0.35, fontWeight: 800 }}>{formatAttempts(selectedAssessment.ATTEMPTED)}</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6}>
                    <Paper elevation={0} sx={{ p: 1.75, height: "100%", border: 1, borderColor: "divider", borderRadius: 2.5, bgcolor: "background.default" }}>
                      <Typography variant="caption" color="text.secondary">Success rate</Typography>
                      <Typography sx={{ mt: 0.35, fontWeight: 800 }}>{selectedAssessment.SUCCESS}</Typography>
                    </Paper>
                  </Grid>
                </Grid>
                <Alert severity="info">
                  Timed assessment sessions and saved attempt history aren’t connected yet. You can continue with the available interview preparation resources.
                </Alert>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 2, flexWrap: "wrap", gap: 1 }}>
              <Button onClick={() => setSelectedAssessment(null)} color="inherit">Close</Button>
              <Button component={RouterLink} to="/interview/onlineinterview" variant="contained" endIcon={<ArrowForwardRoundedIcon />} onClick={() => setSelectedAssessment(null)}>
                Interview prep
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Assessment;
