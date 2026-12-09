import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import LightbulbRoundedIcon from "@mui/icons-material/LightbulbRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import RecordVoiceOverRoundedIcon from "@mui/icons-material/RecordVoiceOverRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TimerRoundedIcon from "@mui/icons-material/TimerRounded";
import { Link as RouterLink } from "react-router-dom";

const categories = ["All topics", "Technical", "Behavioral", "Career"];

const resources = [
  {
    id: "coding",
    category: "Technical",
    title: "Think out loud on a coding problem",
    description: "Practice turning an unfamiliar prompt into a clear, reasoned solution.",
    duration: "20 min",
    level: "Intermediate",
    icon: <CodeRoundedIcon />,
    prompt: "Given a list of numbers and a target, return the indices of two values that add up to the target.",
    takeaways: [
      "Clarify the input, constraints, and expected output.",
      "Explain a straightforward approach before optimizing it.",
      "Walk through an example and test edge cases aloud.",
    ],
  },
  {
    id: "behavioral",
    category: "Behavioral",
    title: "Build sharper STAR stories",
    description: "Shape a specific experience into a concise, memorable answer.",
    duration: "15 min",
    level: "All levels",
    icon: <RecordVoiceOverRoundedIcon />,
    prompt: "Tell me about a time you had to work through a disagreement with a teammate.",
    takeaways: [
      "Set the situation and your responsibility in one or two sentences.",
      "Spend most of the answer on the actions you personally took.",
      "Close with a concrete result and what you learned.",
    ],
  },
  {
    id: "system-design",
    category: "Technical",
    title: "Practice a system design conversation",
    description: "Get comfortable exploring scale, trade-offs, and failure cases.",
    duration: "25 min",
    level: "Advanced",
    icon: <GroupsRoundedIcon />,
    prompt: "Design a URL-shortening service that can handle high read traffic.",
    takeaways: [
      "Ask about users, traffic, latency, and product constraints.",
      "Sketch the main components and the request flow.",
      "Discuss bottlenecks, reliability, and trade-offs as you go.",
    ],
  },
  {
    id: "interview-day",
    category: "Career",
    title: "Get ready for interview day",
    description: "Make a simple plan so logistics do not distract from your answers.",
    duration: "10 min",
    level: "All levels",
    icon: <MenuBookRoundedIcon />,
    prompt: "What is one project you would be excited to explain to this team?",
    takeaways: [
      "Review the role and choose two relevant examples.",
      "Prepare a few thoughtful questions for the interviewer.",
      "Check your setup, route, timing, and any materials you need.",
    ],
  },
];

const InterviewOnline = () => {
  const [category, setCategory] = React.useState("All topics");
  const [query, setQuery] = React.useState("");
  const [selectedResource, setSelectedResource] = React.useState(null);
  const [checkedItems, setCheckedItems] = React.useState([]);
  const [completed, setCompleted] = React.useState([]);

  React.useEffect(() => {
    document.title = "CodeRoutine | Interview Preparation";
  }, []);

  const visibleResources = resources.filter((resource) => {
    const matchesCategory = category === "All topics" || resource.category === category;
    const searchText = (resource.title + " " + resource.description + " " + resource.category).toLowerCase();
    return matchesCategory && searchText.includes(query.trim().toLowerCase());
  });

  const openResource = (resource) => {
    setSelectedResource(resource);
    setCheckedItems([]);
  };

  const closeResource = () => setSelectedResource(null);

  const toggleChecklistItem = (index) => {
    setCheckedItems((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  const markReviewed = () => {
    if (selectedResource) {
      setCompleted((current) =>
        current.includes(selectedResource.id) ? current : [...current, selectedResource.id]
      );
    }
    closeResource();
  };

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
        aria-labelledby="interview-title"
        sx={{
          position: "relative",
          overflow: "hidden",
          color: "#fff",
          background: "linear-gradient(125deg, #111a30 0%, #26375f 55%, #365f79 100%)",
          "&::after": {
            content: '""',
            position: "absolute",
            width: { xs: 230, md: 400 },
            height: { xs: 230, md: 400 },
            right: { xs: -135, md: "9%" },
            top: { xs: -145, md: -230 },
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,.14)",
            boxShadow: "0 0 0 42px rgba(255,255,255,.035), 0 0 0 84px rgba(255,255,255,.025)",
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: { xs: 5, sm: 7, md: 9 } }}>
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
            <Grid item xs={12} md={7}>
              <Stack spacing={2.25} sx={{ maxWidth: 680 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ color: "#c9f3e8" }}>
                  <AutoAwesomeRoundedIcon fontSize="small" />
                  <Typography variant="overline" sx={{ fontWeight: 800, letterSpacing: ".14em" }}>
                    YOUR INTERVIEW PREP SPACE
                  </Typography>
                </Stack>
                <Typography
                  id="interview-title"
                  component="h1"
                  sx={{
                    fontSize: "clamp(2.35rem, 6vw, 4.35rem)",
                    lineHeight: 1.03,
                    fontWeight: 850,
                    letterSpacing: "-.055em",
                    maxWidth: 700,
                  }}
                >
                  Show up ready for the conversation.
                </Typography>
                <Typography sx={{ maxWidth: 590, color: "rgba(255,255,255,.76)", fontSize: { xs: "1rem", sm: "1.12rem" }, lineHeight: 1.75 }}>
                  Build confidence with practical prompts, clear frameworks, and small focused practice sessions.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ pt: 0.5 }}>
                  <Button
                    href="#prep-library"
                    variant="contained"
                    endIcon={<ArrowForwardRoundedIcon />}
                    sx={{
                      minHeight: 48,
                      px: 2.25,
                      color: "#152b38",
                      bgcolor: "#c9f3e8",
                      borderRadius: 2.5,
                      fontWeight: 800,
                      "&:hover": { bgcolor: "#e0fff5" },
                    }}
                  >
                    Explore preparation
                  </Button>
                  <Button
                    component={RouterLink}
                    to="/interview/assessment"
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
                    Browse mock assessments
                  </Button>
                </Stack>
              </Stack>
            </Grid>

            <Grid item xs={12} md={5}>
              <Paper
                elevation={0}
                sx={{
                  maxWidth: 430,
                  ml: { md: "auto" },
                  p: { xs: 2.5, sm: 3 },
                  border: "1px solid rgba(255,255,255,.17)",
                  borderRadius: 4,
                  color: "#fff",
                  bgcolor: "rgba(12,22,42,.5)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Box sx={{ display: "grid", placeItems: "center", width: 48, height: 48, flexShrink: 0, borderRadius: 2.5, color: "#c9f3e8", bgcolor: "rgba(201,243,232,.12)" }}>
                    <TimerRoundedIcon />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,.68)" }}>A little practice goes a long way</Typography>
                    <Typography sx={{ fontWeight: 800, fontSize: "1.12rem" }}>Start with 15 minutes</Typography>
                  </Box>
                </Stack>
                <Stack spacing={1.25} sx={{ mt: 2.5 }}>
                  {[
                    ["01", "Choose one prompt"],
                    ["02", "Practice your answer"],
                    ["03", "Review what to improve"],
                  ].map(([number, label], index) => (
                    <Stack key={number} direction="row" alignItems="center" spacing={1.25}>
                      <Box sx={{ display: "grid", placeItems: "center", width: 28, height: 28, borderRadius: "50%", color: index === 0 ? "#102d35" : "#d8e5ef", bgcolor: index === 0 ? "#c9f3e8" : "rgba(255,255,255,.12)", fontSize: ".75rem", fontWeight: 800 }}>
                        {number}
                      </Box>
                      <Typography variant="body2" sx={{ color: index === 0 ? "#fff" : "rgba(255,255,255,.7)" }}>{label}</Typography>
                    </Stack>
                  ))}
                </Stack>
                <Button
                  onClick={() => openResource(resources[1])}
                  fullWidth
                  variant="contained"
                  startIcon={<PlayArrowRoundedIcon />}
                  sx={{ mt: 2.5, minHeight: 46, borderRadius: 2.5, color: "#152b38", bgcolor: "#c9f3e8", fontWeight: 800, "&:hover": { bgcolor: "#e0fff5" } }}
                >
                  Start a quick warm-up
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container
        id="prep-library"
        component="section"
        maxWidth="lg"
        sx={{ pt: { xs: 4, md: 6 }, scrollMarginTop: 24 }}
        aria-labelledby="library-title"
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ xs: "stretch", md: "flex-end" }}
          justifyContent="space-between"
          spacing={2.25}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 800, letterSpacing: ".14em" }}>
              PREP AT YOUR PACE
            </Typography>
            <Typography id="library-title" component="h2" sx={{ mt: 0.35, fontSize: "clamp(1.75rem, 4vw, 2.45rem)", lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.04em" }}>
              Choose what to work on
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.7 }}>
              Pick a topic and turn a few minutes of practice into progress.
            </Typography>
          </Box>
          <TextField
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search preparation"
            size="small"
            fullWidth
            sx={{
              maxWidth: { xs: "100%", md: 310 },
              "& .MuiOutlinedInput-root": { minHeight: 46, borderRadius: 2.5, bgcolor: "background.paper" },
            }}
            inputProps={{ "aria-label": "Search interview preparation topics" }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon fontSize="small" color="action" />
                </InputAdornment>
              ),
            }}
          />
        </Stack>

        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2.75 }}>
          {categories.map((item) => (
            <Chip
              key={item}
              label={item}
              clickable
              color={category === item ? "primary" : "default"}
              variant={category === item ? "filled" : "outlined"}
              onClick={() => setCategory(item)}
              sx={{ minHeight: 36, px: 0.5, fontWeight: 750 }}
            />
          ))}
        </Stack>

        {visibleResources.length > 0 ? (
          <Grid container spacing={2}>
            {visibleResources.map((resource) => {
              const isCompleted = completed.includes(resource.id);
              return (
                <Grid item xs={12} sm={6} md={3} key={resource.id}>
                  <Card
                    elevation={0}
                    sx={{
                      display: "flex",
                      height: "100%",
                      minHeight: { xs: 280, md: 330 },
                      border: 1,
                      borderColor: isCompleted ? "success.main" : "divider",
                      borderRadius: 3.5,
                      bgcolor: "background.paper",
                      transition: "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
                      "&:hover": { transform: "translateY(-4px)", borderColor: "primary.main", boxShadow: "0 16px 36px rgba(0,0,0,.11)" },
                      "&:focus-within": { borderColor: "primary.main" },
                      "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } },
                    }}
                  >
                    <CardContent sx={{ display: "flex", flexDirection: "column", width: "100%", p: { xs: 2.5, md: 2.75 }, "&:last-child": { pb: { xs: 2.5, md: 2.75 } } }}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                        <Box sx={{ display: "grid", placeItems: "center", width: 46, height: 46, borderRadius: 2.5, color: "primary.main", bgcolor: "action.hover" }}>
                          {resource.icon}
                        </Box>
                        {isCompleted ? (
                          <Chip icon={<CheckCircleRoundedIcon />} label="Reviewed" size="small" color="success" variant="outlined" />
                        ) : (
                          <Chip label={resource.category} size="small" variant="outlined" sx={{ fontWeight: 700 }} />
                        )}
                      </Stack>
                      <Typography component="h3" sx={{ mt: 2.2, fontSize: "1.1rem", lineHeight: 1.3, fontWeight: 850, letterSpacing: "-.02em" }}>
                        {resource.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.9, lineHeight: 1.65 }}>
                        {resource.description}
                      </Typography>
                      <Stack direction="row" spacing={1.5} sx={{ mt: 1.75 }}>
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <TimerRoundedIcon sx={{ fontSize: 17, color: "text.secondary" }} />
                          <Typography variant="caption" color="text.secondary">{resource.duration}</Typography>
                        </Stack>
                        <Typography variant="caption" color="text.secondary">• {resource.level}</Typography>
                      </Stack>
                      <Button
                        onClick={() => openResource(resource)}
                        variant={isCompleted ? "outlined" : "text"}
                        endIcon={<ArrowForwardRoundedIcon />}
                        sx={{ mt: "auto", pt: 2.25, alignSelf: "flex-start", fontWeight: 800 }}
                      >
                        {isCompleted ? "Review topic" : "Open guide"}
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        ) : (
          <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 }, borderRadius: 3, textAlign: "center" }}>
            <SearchRoundedIcon color="action" sx={{ fontSize: 32 }} />
            <Typography sx={{ mt: 1, fontWeight: 800 }}>No topics found</Typography>
            <Typography color="text.secondary" variant="body2" sx={{ mt: 0.5 }}>Try a different search or choose another category.</Typography>
            <Button sx={{ mt: 1.5 }} onClick={() => { setQuery(""); setCategory("All topics"); }}>Clear filters</Button>
          </Paper>
        )}

        <Paper
          elevation={0}
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            gap: 2,
            mt: 3.5,
            p: { xs: 2.5, sm: 3 },
            border: 1,
            borderColor: "divider",
            borderRadius: 3.5,
            bgcolor: "action.hover",
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ display: "grid", placeItems: "center", flexShrink: 0, width: 46, height: 46, borderRadius: 2.5, color: "secondary.main", bgcolor: "background.paper" }}>
              <LightbulbRoundedIcon />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 850 }}>Want to practice in a mock format?</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3 }}>
                Explore interview formats and assessment snapshots.
              </Typography>
            </Box>
          </Stack>
          <Button component={RouterLink} to="/interview/assessment" endIcon={<ArrowForwardRoundedIcon />} sx={{ minHeight: 42, flexShrink: 0, fontWeight: 800 }}>
            Browse assessments
          </Button>
        </Paper>
      </Container>

      <Dialog
        open={Boolean(selectedResource)}
        onClose={closeResource}
        fullWidth
        maxWidth="sm"
        aria-labelledby="resource-dialog-title"
        PaperProps={{ sx: { borderRadius: { xs: 3, sm: 4 }, bgcolor: "background.paper" } }}
      >
        {selectedResource && (
          <>
            <DialogTitle id="resource-dialog-title" sx={{ pb: 1, pr: 7 }}>
              <Stack direction="row" alignItems="center" spacing={1.25}>
                <Box sx={{ display: "grid", placeItems: "center", flexShrink: 0, width: 44, height: 44, borderRadius: 2.5, color: "primary.main", bgcolor: "action.hover" }}>
                  {selectedResource.icon}
                </Box>
                <Box>
                  <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 800, letterSpacing: ".1em" }}>
                    {selectedResource.category} · {selectedResource.duration}
                  </Typography>
                  <Typography component="h2" sx={{ fontSize: { xs: "1.15rem", sm: "1.3rem" }, lineHeight: 1.25, fontWeight: 850 }}>
                    {selectedResource.title}
                  </Typography>
                </Box>
              </Stack>
            </DialogTitle>
            <DialogContent dividers sx={{ py: 2.5 }}>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Take a moment to answer this prompt aloud or jot down a few notes. Use the guide below to shape your response.
              </Typography>
              <Paper variant="outlined" sx={{ mt: 2, p: { xs: 2, sm: 2.25 }, borderRadius: 2.5, bgcolor: "action.hover" }}>
                <Typography variant="overline" sx={{ fontWeight: 800, color: "text.secondary", letterSpacing: ".1em" }}>YOUR PRACTICE PROMPT</Typography>
                <Typography sx={{ mt: 0.5, fontWeight: 750, lineHeight: 1.55 }}>{selectedResource.prompt}</Typography>
              </Paper>
              <Typography sx={{ mt: 2.5, mb: 1, fontWeight: 850 }}>A few things to keep in mind</Typography>
              <Stack spacing={0.75}>
                {selectedResource.takeaways.map((takeaway, index) => {
                  const checked = checkedItems.includes(index);
                  return (
                    <Button
                      key={takeaway}
                      onClick={() => toggleChecklistItem(index)}
                      color="inherit"
                      startIcon={<CheckCircleRoundedIcon color={checked ? "success" : "disabled"} />}
                      sx={{
                        justifyContent: "flex-start",
                        alignItems: "flex-start",
                        py: 1,
                        px: 1.25,
                        textAlign: "left",
                        whiteSpace: "normal",
                        borderRadius: 2,
                        color: checked ? "text.primary" : "text.secondary",
                        bgcolor: checked ? "action.hover" : "transparent",
                      }}
                    >
                      {takeaway}
                    </Button>
                  );
                })}
              </Stack>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.25 }}>
                {checkedItems.length} of {selectedResource.takeaways.length} tips reviewed
              </Typography>
            </DialogContent>
            <DialogActions sx={{ p: { xs: 2, sm: 2.5 }, gap: 1, flexWrap: "wrap" }}>
              <Button onClick={closeResource} color="inherit" sx={{ minHeight: 42 }}>Close</Button>
              <Button onClick={markReviewed} variant="contained" startIcon={<CheckCircleRoundedIcon />} sx={{ minHeight: 42, ml: "auto", borderRadius: 2.5, fontWeight: 800 }}>
                Mark as reviewed
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default InterviewOnline;
