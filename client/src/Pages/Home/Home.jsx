import React, { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import TerminalRoundedIcon from "@mui/icons-material/TerminalRounded";
import TimelineRoundedIcon from "@mui/icons-material/TimelineRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";
import { Link as RouterLink } from "react-router-dom";
import { ContextStore } from "../../Context/ContextStore.jsx";
import { cards } from "./Config.js";

const learningBenefits = [
  {
    icon: <TaskAltRoundedIcon />,
    title: "Practice with purpose",
    detail: "Build confidence one problem at a time",
  },
  {
    icon: <MenuBookRoundedIcon />,
    title: "Learn in your rhythm",
    detail: "Follow a path that fits your goals",
  },
  {
    icon: <WorkspacePremiumRoundedIcon />,
    title: "Get interview ready",
    detail: "Turn steady progress into real momentum",
  },
];

function Home() {
  const { userData } = ContextStore();
  const [searchQuery, setSearchQuery] = useState("");

  React.useEffect(() => {
    document.title = "CodeRoutine | Home";
  }, []);

  const filteredCards = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return cards;
    return cards.filter((card) =>
      (card.title + " " + card.description).toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleSearch = (event) => {
    event.preventDefault();
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary" }}>
      <Box
        component="main"
        sx={{
          overflow: "hidden",
          background:
            "radial-gradient(ellipse at 82% 12%, rgba(43, 115, 255, 0.12), transparent 28%), var(--app-page-bg)",
        }}
      >
        <Box
          component="section"
          aria-labelledby="home-hero-title"
          sx={{
            position: "relative",
            overflow: "hidden",
            color: "white",
            background:
              "linear-gradient(125deg, #101a30 0%, #142b4d 55%, #174b68 100%)",
            "&::before": {
              content: '""',
              position: "absolute",
              width: { xs: 260, md: 420 },
              height: { xs: 260, md: 420 },
              borderRadius: "50%",
              right: { xs: -100, md: "7%" },
              top: { xs: 40, md: -150 },
              border: "1px solid rgba(255,255,255,.09)",
              boxShadow:
                "0 0 0 42px rgba(255,255,255,.025), 0 0 0 88px rgba(255,255,255,.02)",
              pointerEvents: "none",
            },
          }}
        >
          <Container maxWidth="xl" sx={{ position: "relative", py: { xs: 7, sm: 9, md: 12 } }}>
            <Grid container spacing={{ xs: 6, md: 4 }} alignItems="center">
              <Grid item xs={12} lg={7}>
                <Stack spacing={3} sx={{ maxWidth: 690 }}>
                  <Chip
                    icon={<AutoAwesomeRoundedIcon />}
                    label="A better way to build your coding habit"
                    sx={{
                      alignSelf: "flex-start",
                      color: "#c5f36b",
                      bgcolor: "rgba(197,243,107,.1)",
                      border: "1px solid rgba(197,243,107,.25)",
                      "& .MuiChip-icon": { color: "#c5f36b" },
                    }}
                  />
                  <Typography
                    id="home-hero-title"
                    component="h1"
                    sx={{
                      fontSize: "clamp(2.7rem, 7vw, 5.3rem)",
                      lineHeight: 1.02,
                      fontWeight: 800,
                      letterSpacing: "-.055em",
                      maxWidth: 760,
                    }}
                  >
                    Make every day a{" "}
                    <Box component="span" sx={{ color: "#c5f36b" }}>
                      little more
                    </Box>{" "}
                    code.
                  </Typography>
                  <Typography
                    sx={{
                      maxWidth: 600,
                      color: "rgba(235,243,255,.78)",
                      fontSize: { xs: "1rem", sm: "1.15rem" },
                      lineHeight: 1.75,
                    }}
                  >
                    Practice real problems, explore focused learning paths, and
                    feel ready for your next technical interview.
                  </Typography>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.5}
                    sx={{ pt: 1 }}
                  >
                    <Button
                      component={RouterLink}
                      to={userData ? "/courses" : "/signup"}
                      variant="contained"
                      endIcon={<ArrowForwardRoundedIcon />}
                      sx={{
                        minHeight: 50,
                        px: 2.5,
                        color: "#172238",
                        bgcolor: "#c5f36b",
                        fontWeight: 700,
                        "&:hover": { bgcolor: "#d4ff85", transform: "translateY(-2px)" },
                      }}
                    >
                      {userData ? "Continue learning" : "Start learning"}
                    </Button>
                    <Button
                      component={RouterLink}
                      to="/problems"
                      variant="outlined"
                      sx={{
                        minHeight: 50,
                        px: 2.5,
                        color: "white",
                        borderColor: "rgba(255,255,255,.38)",
                        "&:hover": {
                          borderColor: "white",
                          bgcolor: "rgba(255,255,255,.08)",
                        },
                      }}
                    >
                      Explore problems
                    </Button>
                  </Stack>
                  <Stack
                    direction="row"
                    spacing={1}
                    alignItems="center"
                    sx={{ pt: 1, color: "rgba(235,243,255,.68)" }}
                  >
                    <CodeRoundedIcon fontSize="small" />
                    <Typography variant="body2">
                      Your next breakthrough starts with one small step.
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>

              <Grid item xs={12} lg={5}>
                <Box
                  aria-label="CodeRoutine practice workspace preview"
                  sx={{
                    position: "relative",
                    maxWidth: 510,
                    mx: { xs: "auto", lg: "auto" },
                    width: "100%",
                    pt: { xs: 2, md: 3 },
                    pb: { xs: 2, md: 3 },
                  }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      overflow: "hidden",
                      borderRadius: 4,
                      color: "#e9f1ff",
                      bgcolor: "rgba(11,18,32,.84)",
                      border: "1px solid rgba(255,255,255,.15)",
                      boxShadow: "0 30px 90px rgba(0,0,0,.32)",
                      transform: { md: "rotate(1.5deg)" },
                    }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={0.8}
                      sx={{
                        px: 2,
                        py: 1.5,
                        borderBottom: "1px solid rgba(255,255,255,.1)",
                      }}
                    >
                      {["#ff7b72", "#f2cc60", "#7ee787"].map((color) => (
                        <Box
                          key={color}
                          sx={{
                            width: 9,
                            height: 9,
                            borderRadius: "50%",
                            bgcolor: color,
                          }}
                        />
                      ))}
                      <Typography
                        variant="caption"
                        sx={{ ml: 1, color: "rgba(233,241,255,.58)" }}
                      >
                        daily-practice.js
                      </Typography>
                      <Box sx={{ flexGrow: 1 }} />
                      <TerminalRoundedIcon fontSize="small" sx={{ opacity: 0.6 }} />
                    </Stack>
                    <Box sx={{ p: { xs: 2.5, sm: 3.5 }, fontFamily: "monospace" }}>
                      <Typography variant="caption" sx={{ color: "#7f91ad" }}>
                        // small steps, big progress
                      </Typography>
                      <Typography sx={{ mt: 2, color: "#d2a8ff", fontFamily: "inherit" }}>
                        function <Box component="span" sx={{ color: "#79c0ff" }}>keepGoing</Box>() {"{"}
                      </Typography>
                      <Typography sx={{ pl: 2, color: "#e6edf3", fontFamily: "inherit" }}>
                        const today = <Box component="span" sx={{ color: "#a5d6ff" }}>oneProblem</Box>();
                      </Typography>
                      <Typography sx={{ pl: 2, color: "#e6edf3", fontFamily: "inherit" }}>
                        return today + <Box component="span" sx={{ color: "#a5d6ff" }}>practice</Box>;
                      </Typography>
                      <Typography sx={{ color: "#d2a8ff", fontFamily: "inherit" }}>{"}"}</Typography>
                      <Paper
                        elevation={0}
                        sx={{
                          mt: 3,
                          px: 1.5,
                          py: 1.2,
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          borderRadius: 2,
                          color: "#c5f36b",
                          bgcolor: "rgba(197,243,107,.09)",
                          border: "1px solid rgba(197,243,107,.18)",
                        }}
                      >
                        <TaskAltRoundedIcon fontSize="small" />
                        <Typography variant="body2">Progress saved. Keep your streak going.</Typography>
                      </Paper>
                    </Box>
                  </Paper>
                  <Paper
                    elevation={0}
                    sx={{
                      position: "absolute",
                      right: { xs: -4, sm: -18 },
                      bottom: 0,
                      px: 1.6,
                      py: 1.2,
                      display: "flex",
                      gap: 1,
                      alignItems: "center",
                      borderRadius: 3,
                      color: "#16243a",
                      bgcolor: "background.paper",
                      boxShadow: "0 14px 35px rgba(4,13,27,.2)",
                    }}
                  >
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        display: "grid",
                        placeItems: "center",
                        borderRadius: 2,
                        color: "primary.main",
                        bgcolor: "#eaf0ff",
                      }}
                    >
                      <TimelineRoundedIcon />
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Your pace
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        One step at a time
                      </Typography>
                    </Box>
                  </Paper>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        <Container maxWidth="xl" sx={{ py: { xs: 4, md: 5 } }}>
          <Grid container spacing={2}>
            {learningBenefits.map((benefit) => (
              <Grid item key={benefit.title} xs={12} md={4}>
                <Paper
                  elevation={0}
                  sx={{
                    height: "100%",
                    p: { xs: 2, sm: 2.5 },
                    display: "flex",
                    alignItems: "center",
                    gap: 1.75,
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 3,
                    bgcolor: "background.paper",
                  }}
                >
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      flexShrink: 0,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 2.5,
                      color: "primary.main",
                      bgcolor: "action.hover",
                    }}
                  >
                    {benefit.icon}
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>{benefit.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {benefit.detail}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>

        <Container
          component="section"
          maxWidth="xl"
          sx={{ pt: { xs: 3, md: 5 }, pb: { xs: 8, md: 11 } }}
          aria-labelledby="learning-paths-title"
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "stretch", md: "flex-end" }}
            justifyContent="space-between"
            spacing={2.5}
            sx={{ mb: 3 }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{ color: "primary.main", fontWeight: 800, letterSpacing: ".14em" }}
              >
                PICK UP A NEW SKILL
              </Typography>
              <Typography
                id="learning-paths-title"
                component="h2"
                sx={{
                  mt: 0.4,
                  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                  lineHeight: 1.15,
                  fontWeight: 800,
                  letterSpacing: "-.035em",
                }}
              >
                Find your next learning path
              </Typography>
              <Typography sx={{ mt: 1, color: "text.secondary" }}>
                Explore a topic, then make it part of your routine.
              </Typography>
            </Box>
            <Paper
              component="form"
              onSubmit={handleSearch}
              elevation={0}
              sx={{
                width: { xs: "100%", md: 390 },
                maxWidth: "100%",
                border: 1,
                borderColor: "divider",
                borderRadius: 3,
                bgcolor: "background.paper",
              }}
            >
              <TextField
                fullWidth
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search React, AWS, bootcamp..."
                aria-label="Search learning paths"
                size="medium"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRoundedIcon sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                    "& fieldset": { border: 0 },
                  },
                }}
              />
            </Paper>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            flexWrap="wrap"
            sx={{ mb: 3 }}
            aria-label="Filter learning paths"
          >
            {["React", "AWS", "iOS", "Bootcamp"].map((topic) => (
              <Chip
                key={topic}
                label={topic}
                clickable
                onClick={() =>
                  setSearchQuery(searchQuery.toLowerCase() === topic.toLowerCase() ? "" : topic)
                }
                color={searchQuery.toLowerCase() === topic.toLowerCase() ? "primary" : "default"}
                variant={searchQuery.toLowerCase() === topic.toLowerCase() ? "filled" : "outlined"}
                sx={{ bgcolor: searchQuery.toLowerCase() === topic.toLowerCase() ? undefined : "background.paper" }}
              />
            ))}
            {searchQuery && (
              <Button size="small" onClick={() => setSearchQuery("")}>
                Clear filter
              </Button>
            )}
          </Stack>

          <Grid container spacing={2.5}>
            {filteredCards.map((card) => (
              <Grid item key={card.id} xs={12} sm={6} lg={3}>
                <Card
                  component={RouterLink}
                  to="/courses"
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    overflow: "hidden",
                    color: "inherit",
                    textDecoration: "none",
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 3,
                    boxShadow: "0 4px 16px rgba(0,0,0,.06)",
                    transition: "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      borderColor: "primary.main",
                      boxShadow: "0 18px 36px rgba(0,0,0,.14)",
                    },
                    "&:focus-visible": {
                      outline: "3px solid",
                      outlineColor: "primary.main",
                      outlineOffset: 3,
                    },
                    "@media (prefers-reduced-motion: reduce)": {
                      transition: "none",
                      "&:hover": { transform: "none" },
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    image={card.image}
                    alt=""
                    sx={{
                      height: { xs: 160, sm: 175 },
                      width: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
                    <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 800 }}>
                      LEARNING PATH
                    </Typography>
                    <Typography component="h3" variant="h5" sx={{ mt: 0.5, fontWeight: 750 }}>
                      {card.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.8 }}>
                      {card.description}
                    </Typography>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      sx={{ mt: 2.5, color: "primary.main", fontWeight: 700 }}
                    >
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        Explore courses
                      </Typography>
                      <ArrowForwardRoundedIcon fontSize="small" />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
            {filteredCards.length === 0 && (
              <Grid item xs={12}>
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 3, sm: 5 },
                    textAlign: "center",
                    border: "1px dashed",
                    borderColor: "divider",
                    borderRadius: 3,
                    bgcolor: "background.paper",
                  }}
                >
                  <SearchRoundedIcon sx={{ color: "text.secondary", fontSize: 36 }} />
                  <Typography variant="h6" sx={{ mt: 1, fontWeight: 700 }}>
                    No learning paths found
                  </Typography>
                  <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                    Try another topic or clear your search.
                  </Typography>
                  <Button sx={{ mt: 2 }} onClick={() => setSearchQuery("")}>
                    Show all paths
                  </Button>
                </Paper>
              </Grid>
            )}
          </Grid>
        </Container>

        <Container maxWidth="xl" sx={{ pb: { xs: 7, md: 10 } }}>
          <Paper
            elevation={0}
            sx={{
              position: "relative",
              overflow: "hidden",
              p: { xs: 3, sm: 4, md: 5 },
              borderRadius: { xs: 3, md: 4 },
              color: "white",
              background:
                "linear-gradient(110deg, #1b2d4b 0%, #1b4567 72%, #20627a 100%)",
              "&::after": {
                content: '""',
                position: "absolute",
                width: 220,
                height: 220,
                borderRadius: "50%",
                right: -70,
                bottom: -140,
                border: "35px solid rgba(255,255,255,.07)",
              },
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "flex-start", sm: "center" }}
              justifyContent="space-between"
              spacing={2.5}
              sx={{ position: "relative", zIndex: 1 }}
            >
              <Box sx={{ maxWidth: 620 }}>
                <Typography variant="overline" sx={{ color: "#c5f36b", fontWeight: 800 }}>
                  READY WHEN YOU ARE
                </Typography>
                <Typography
                  component="h2"
                  sx={{
                    mt: 0.5,
                    fontSize: "clamp(1.6rem, 4vw, 2.5rem)",
                    lineHeight: 1.15,
                    fontWeight: 800,
                  }}
                >
                  Your next session starts with one problem.
                </Typography>
                <Typography sx={{ mt: 1, color: "rgba(235,243,255,.75)" }}>
                  Jump into practice and keep your momentum moving.
                </Typography>
              </Box>
              <Button
                component={RouterLink}
                to="/problems"
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  flexShrink: 0,
                  minHeight: 48,
                  px: 2.5,
                  color: "#172238",
                  bgcolor: "#c5f36b",
                  fontWeight: 700,
                  "&:hover": { bgcolor: "#d4ff85" },
                }}
              >
                Browse problems
              </Button>
            </Stack>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
}

export default Home;
