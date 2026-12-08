import React, { useMemo, useState } from "react";
import {
  Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Container,
  InputAdornment, Pagination, Paper, Stack, Tabs, Tab, TextField, Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { Link as RouterLink } from "react-router-dom";
import Trophy from "../../assets/Contest/trophy.png";
import WeeklyContest291 from "../../assets/Contest/FeaturedContest/WeeklyContest291.png";
import BiweeklyContest from "../../assets/Contest/FeaturedContest/biweekly-contest.jpg";
import Contest200 from "../../assets/Contest/FeaturedContest/contest.jpg";
import { data as practiceRounds } from "./Config.js";

const featuredRounds = [
  { id: "featured-weekly-291", title: "Weekly Contest 291", series: "Weekly", image: WeeklyContest291, description: "A featured weekly round to revisit for focused practice." },
  { id: "featured-biweekly", title: "Biweekly Contest", series: "Biweekly", image: BiweeklyContest, description: "Switch up your routine with a featured biweekly practice round." },
  { id: "featured-contest-200", title: "Contest 200", series: "Weekly", image: Contest200, description: "Explore another featured set from the contest archive." },
];

const rounds = [
  ...featuredRounds,
  ...practiceRounds.map((round) => ({
    id: "practice-" + round.id,
    title: "Weekly practice round " + round.id,
    series: "Weekly",
    image: round.img,
    description: "Open the problem library and work through coding challenges at your own pace.",
  })),
];
const PAGE_SIZE = 6;

const Contest = () => {
  const [series, setSeries] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  React.useEffect(() => {
    document.title = "CodeRoutine | Contest practice";
  }, []);

  const weeklyCount = rounds.filter((round) => round.series === "Weekly").length;
  const biweeklyCount = rounds.filter((round) => round.series === "Biweekly").length;
  const filteredRounds = useMemo(() => {
    const query = search.trim().toLowerCase();
    return rounds.filter((round) => {
      const matchesSeries = series === "All" || round.series === series;
      const matchesSearch = !query ||
        (round.title + " " + round.series + " " + round.description).toLowerCase().includes(query);
      return matchesSeries && matchesSearch;
    });
  }, [series, search]);

  const pageCount = Math.max(1, Math.ceil(filteredRounds.length / PAGE_SIZE));
  const visibleRounds = filteredRounds.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <Box component="main" sx={{ minHeight: "100vh", pb: { xs: 5, md: 9 }, bgcolor: "background.default", color: "text.primary" }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 3, sm: 5, md: 7 } }}>
        <Paper
          elevation={0}
          sx={{
            position: "relative", overflow: "hidden", p: { xs: 3, sm: 4, md: 5.5 },
            borderRadius: { xs: 4, md: 5 }, color: "#fff",
            background: "linear-gradient(120deg, #171f3d 0%, #293969 58%, #6261ac 100%)",
            boxShadow: "0 24px 56px rgba(25, 35, 81, .2)",
            "&::after": {
              content: '""', position: "absolute", width: { xs: 200, md: 340 },
              height: { xs: 200, md: 340 }, right: { xs: -110, md: 10 },
              top: { xs: -120, md: -195 }, borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.18)",
              boxShadow: "0 0 0 38px rgba(255,255,255,.035), 0 0 0 78px rgba(255,255,255,.025)",
              pointerEvents: "none",
            },
          }}
        >
          <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" spacing={{ xs: 2.5, md: 4 }} sx={{ position: "relative", zIndex: 1 }}>
            <Box sx={{ maxWidth: 660 }}>
              <Chip
                icon={<EmojiEventsRoundedIcon sx={{ color: "inherit !important" }} />}
                label="Contest practice"
                sx={{ mb: 2, color: "#e2e1ff", bgcolor: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.16)", fontWeight: 700 }}
              />
              <Typography component="h1" sx={{ fontSize: { xs: "2.25rem", sm: "2.9rem", md: "3.5rem" }, lineHeight: 1.04, letterSpacing: "-.05em", fontWeight: 850 }}>
                Challenge yourself.
                <Box component="span" sx={{ color: "#b8b6ff" }}> Grow with every round.</Box>
              </Typography>
              <Typography sx={{ mt: 1.75, maxWidth: 590, color: "rgba(255,255,255,.75)", lineHeight: 1.7, fontSize: { xs: ".98rem", sm: "1.06rem" } }}>
                Browse contest-inspired practice rounds, choose a series, and jump into coding challenges whenever you’re ready.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ mt: 3 }}>
                <Button component={RouterLink} to="/problems" variant="contained" endIcon={<ArrowForwardRoundedIcon />} sx={{ minHeight: 46, px: 2.25, color: "#282851", bgcolor: "#fff", borderRadius: 2.5, fontWeight: 800, "&:hover": { bgcolor: "#efefff" } }}>
                  Browse problems
                </Button>
                <Button href="#contest-library" variant="outlined" sx={{ minHeight: 46, px: 2.25, color: "#fff", borderColor: "rgba(255,255,255,.4)", borderRadius: 2.5, fontWeight: 750, "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,.08)" } }}>
                  Explore rounds
                </Button>
              </Stack>
            </Box>
            <Box component="img" src={Trophy} alt="" aria-hidden="true" sx={{ display: { xs: "none", sm: "block" }, width: { sm: 150, md: 205 }, height: { sm: 150, md: 205 }, objectFit: "contain", filter: "drop-shadow(0 18px 24px rgba(0,0,0,.22))", flexShrink: 0 }} />
          </Stack>

          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: { xs: 1, sm: 1.5 }, mt: { xs: 3, md: 4 }, maxWidth: 660, position: "relative", zIndex: 1 }}>
            {[["Practice rounds", rounds.length], ["Weekly series", weeklyCount], ["Biweekly series", biweeklyCount]].map(([label, value]) => (
              <Box key={label} sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 3, bgcolor: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.12)" }}>
                <Typography sx={{ fontSize: { xs: "1.4rem", sm: "1.7rem" }, fontWeight: 800 }}>{value}</Typography>
                <Typography sx={{ color: "rgba(255,255,255,.7)", fontSize: { xs: ".66rem", sm: ".8rem" } }}>{label}</Typography>
              </Box>
            ))}
          </Box>
        </Paper>

        <Box id="contest-library" sx={{ mt: { xs: 4, md: 5.5 }, scrollMarginTop: 24 }}>
          <Stack direction={{ xs: "column", md: "row" }} alignItems={{ xs: "stretch", md: "flex-end" }} justifyContent="space-between" spacing={2} sx={{ mb: 2.5 }}>
            <Box>
              <Typography component="h2" sx={{ fontSize: { xs: "1.65rem", sm: "2rem" }, fontWeight: 850, letterSpacing: "-.035em" }}>Find a practice round</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.4 }}>{filteredRounds.length} {filteredRounds.length === 1 ? "round" : "rounds"} to explore</Typography>
            </Box>
            <TextField
              value={search}
              onChange={(event) => { setSearch(event.target.value); setPage(1); }}
              placeholder="Search rounds"
              aria-label="Search practice rounds"
              size="small"
              sx={{ minWidth: { sm: 290 }, "& .MuiOutlinedInput-root": { bgcolor: "background.paper", borderRadius: 3, minHeight: 46 } }}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchRoundedIcon color="action" /></InputAdornment> }}
            />
          </Stack>

          <Tabs value={series} onChange={(_, value) => { setSeries(value); setPage(1); }} variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile aria-label="Filter practice rounds by series" sx={{ mb: 2.5, minHeight: 42, "& .MuiTab-root": { minHeight: 42, minWidth: { xs: 100, sm: 125 }, px: 1.5, textTransform: "none", fontWeight: 750 } }}>
            <Tab value="All" label="All rounds" />
            <Tab value="Weekly" label="Weekly" />
            <Tab value="Biweekly" label="Biweekly" />
          </Tabs>

          {visibleRounds.length > 0 ? (
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" }, gap: { xs: 1.5, md: 2 } }}>
              {visibleRounds.map((round) => (
                <Card component="article" key={round.id} elevation={0} sx={{ display: "flex", flexDirection: "column", minWidth: 0, overflow: "hidden", border: 1, borderColor: "divider", borderRadius: 4, bgcolor: "background.paper", transition: "transform .2s ease, box-shadow .2s ease", "&:hover": { transform: "translateY(-4px)", boxShadow: "0 18px 38px rgba(24, 33, 74, .12)" }, "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } } }}>
                  <CardMedia component="img" image={round.image} alt="" sx={{ height: { xs: 165, sm: 175 }, objectFit: "cover" }} />
                  <CardContent sx={{ p: 2.5, flexGrow: 1 }}>
                    <Chip label={round.series + " series"} size="small" color="primary" variant="outlined" sx={{ borderRadius: 1.5, fontWeight: 700 }} />
                    <Typography component="h3" sx={{ mt: 1.5, fontSize: "1.12rem", lineHeight: 1.35, fontWeight: 800 }}>{round.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.65 }}>{round.description}</Typography>
                  </CardContent>
                  <CardActions sx={{ px: 2.5, pb: 2.25, pt: 0 }}>
                    <Button component={RouterLink} to="/problems" fullWidth variant="contained" endIcon={<ArrowForwardRoundedIcon />} sx={{ justifyContent: "space-between", borderRadius: 2.5, py: 1, fontWeight: 750 }}>
                      Browse challenges
                    </Button>
                  </CardActions>
                </Card>
              ))}
            </Box>
          ) : (
            <Paper elevation={0} sx={{ py: { xs: 6, md: 8 }, px: 3, textAlign: "center", border: 1, borderStyle: "dashed", borderColor: "divider", borderRadius: 4 }}>
              <SearchRoundedIcon sx={{ color: "text.secondary", fontSize: 40 }} />
              <Typography component="h3" variant="h6" sx={{ mt: 1, fontWeight: 800 }}>No practice rounds match</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.75 }}>Try another search or switch to a different series.</Typography>
              <Button onClick={() => { setSearch(""); setSeries("All"); setPage(1); }} sx={{ mt: 1.5, textTransform: "none", fontWeight: 750 }}>Reset filters</Button>
            </Paper>
          )}

          {pageCount > 1 && (
            <Stack alignItems="center" sx={{ mt: 4 }}>
              <Pagination count={pageCount} page={page} onChange={(_, nextPage) => { setPage(nextPage); document.getElementById("contest-library")?.scrollIntoView({ behavior: "smooth", block: "start" }); }} color="primary" shape="rounded" siblingCount={0} boundaryCount={1} aria-label="Practice round pages" />
            </Stack>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default Contest;
