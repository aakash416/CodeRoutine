import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  InputAdornment,
  MenuItem,
  Pagination,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import DataObjectRoundedIcon from "@mui/icons-material/DataObjectRounded";
import { Link as RouterLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProblems } from "../../features/problems/problemActions";
import { ContextStore } from "../../Context/ContextStore";

const getDifficultyColor = (difficulty) => {
  switch (String(difficulty || "").toLowerCase()) {
    case "easy": return "success";
    case "medium": return "warning";
    case "hard": return "error";
    default: return "default";
  }
};

const Problems = () => {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [selectedTags, setSelectedTags] = useState([]);
  const [page, setPage] = useState(1);
  const { userData } = ContextStore();
  const dispatch = useDispatch();
  const { problems, loading, error } = useSelector((state) => state.problems);
  const questions = Array.isArray(problems) ? problems : [];
  const pageSize = 9;

  useEffect(() => {
    document.title = "CodeRoutine | Problems";
    dispatch(fetchProblems());
  }, [dispatch]);

  const tagCounts = useMemo(() => {
    const counts = new Map();
    questions.forEach((question) => {
      (Array.isArray(question?.tags) ? question.tags : []).forEach((tag) => {
        const normalized = String(tag).trim();
        if (normalized) counts.set(normalized, (counts.get(normalized) || 0) + 1);
      });
    });
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    const query = search.trim().toLowerCase();
    return questions
      .filter((question) => {
        const tags = Array.isArray(question?.tags)
          ? question.tags.map((tag) => String(tag).trim()).filter(Boolean)
          : [];
        const matchesSearch =
          !query ||
          [question?.title, question?.description, ...tags]
            .filter(Boolean)
            .some((value) => String(value).toLowerCase().includes(query));
        const matchesDifficulty =
          difficulty === "All" ||
          String(question?.difficulty || "").toLowerCase() === difficulty.toLowerCase();
        const matchesTags =
          selectedTags.length === 0 ||
          selectedTags.every((tag) => tags.includes(tag));
        return matchesSearch && matchesDifficulty && matchesTags;
      })
      .sort((a, b) =>
        String(a?.title || "").localeCompare(String(b?.title || ""), undefined, {
          sensitivity: "base",
        })
      );
  }, [questions, search, difficulty, selectedTags]);

  const pageCount = Math.max(1, Math.ceil(filteredQuestions.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleQuestions = filteredQuestions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const toggleTag = (tag) => {
    setSelectedTags((current) =>
      current.includes(tag)
        ? current.filter((item) => item !== tag)
        : [...current, tag]
    );
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setDifficulty("All");
    setSelectedTags([]);
    setPage(1);
  };

  const difficultyCount = (level) =>
    questions.filter(
      (question) =>
        String(question?.difficulty || "").toLowerCase() === level.toLowerCase()
    ).length;

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        pb: { xs: 5, md: 9 },
        background:
          "radial-gradient(ellipse at 78% 0%, rgba(119, 105, 255, .13), transparent 32%), var(--app-page-bg)",
      }}
    >
      <Container maxWidth="lg" sx={{ pt: { xs: 3, sm: 5, md: 7 } }}>
        <Paper
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            p: { xs: 3, sm: 4, md: 6 },
            borderRadius: { xs: 4, md: 6 },
            color: "#fff",
            background:
              "linear-gradient(125deg, #171b35 0%, #252c53 55%, #4e4c91 100%)",
            boxShadow: "0 24px 60px rgba(30, 36, 76, .18)",
            "&::after": {
              content: '""',
              position: "absolute",
              width: { xs: 180, md: 330 },
              height: { xs: 180, md: 330 },
              right: { xs: -85, md: 60 },
              top: { xs: -92, md: -165 },
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.18)",
              boxShadow:
                "0 0 0 38px rgba(255,255,255,.035), 0 0 0 78px rgba(255,255,255,.025)",
              pointerEvents: "none",
            },
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
            spacing={3}
            sx={{ position: "relative", zIndex: 1 }}
          >
            <Box sx={{ maxWidth: 650 }}>
              <Chip
                icon={<CodeRoundedIcon sx={{ color: "inherit !important" }} />}
                label="Practice that moves you forward"
                sx={{
                  mb: 2,
                  color: "#dcdcff",
                  bgcolor: "rgba(255,255,255,.1)",
                  border: "1px solid rgba(255,255,255,.15)",
                  fontWeight: 700,
                }}
              />
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: "2.15rem", sm: "2.8rem", md: "3.35rem" },
                  lineHeight: 1.05,
                  letterSpacing: "-.045em",
                  fontWeight: 850,
                }}
              >
                Find your next
                <Box component="span" sx={{ color: "#aaa8ff" }}> challenge.</Box>
              </Typography>
              <Typography
                sx={{
                  mt: 2,
                  maxWidth: 580,
                  color: "rgba(255,255,255,.72)",
                  fontSize: { xs: ".98rem", sm: "1.08rem" },
                  lineHeight: 1.7,
                }}
              >
                Build confidence one problem at a time. Explore coding challenges,
                pick a difficulty, and jump straight into the editor.
              </Typography>
            </Box>
            {userData?.role === "admin" && (
              <Button
                component={RouterLink}
                to="/problems/protalent"
                variant="contained"
                sx={{
                  flexShrink: 0,
                  bgcolor: "#fff",
                  color: "#282c56",
                  fontWeight: 800,
                  px: 2.5,
                  py: 1.25,
                  "&:hover": { bgcolor: "#efefff" },
                }}
              >
                ProTalent tools
              </Button>
            )}
          </Stack>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: { xs: 1, sm: 2 },
              mt: { xs: 4, md: 5 },
              maxWidth: 660,
              position: "relative",
              zIndex: 1,
            }}
          >
            {[
              ["Total challenges", questions.length],
              ["Easy", difficultyCount("Easy")],
              ["Medium + Hard", difficultyCount("Medium") + difficultyCount("Hard")],
            ].map(([label, value]) => (
              <Box
                key={label}
                sx={{
                  p: { xs: 1.5, sm: 2 },
                  borderRadius: 3,
                  bgcolor: "rgba(255,255,255,.08)",
                  border: "1px solid rgba(255,255,255,.12)",
                }}
              >
                <Typography sx={{ fontSize: { xs: "1.4rem", sm: "1.8rem" }, fontWeight: 800 }}>
                  {value}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,.68)", fontSize: { xs: ".68rem", sm: ".8rem" } }}>
                  {label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Paper>

        <Box id="problem-library" sx={{ mt: { xs: 4, md: 6 }, scrollMarginTop: 24 }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "stretch", md: "flex-end" }}
            justifyContent="space-between"
            spacing={2}
            sx={{ mb: 2.5 }}
          >
            <Box>
              <Typography component="h2" variant="h4" sx={{ fontWeight: 850, letterSpacing: "-.035em", color: "text.primary" }}>
                Problem library
              </Typography>
              <Typography sx={{ mt: 0.5, color: "text.secondary" }}>
                {filteredQuestions.length} {filteredQuestions.length === 1 ? "challenge" : "challenges"} to explore
              </Typography>
            </Box>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25}>
              <TextField
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search problems or topics"
                aria-label="Search problems or topics"
                size="small"
                sx={{
                  minWidth: { sm: 290 },
                  "& .MuiOutlinedInput-root": {
                    bgcolor: "background.paper",
                    borderRadius: 3,
                    minHeight: 46,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRoundedIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                select
                size="small"
                value={difficulty}
                onChange={(event) => {
                  setDifficulty(event.target.value);
                  setPage(1);
                }}
                aria-label="Filter by difficulty"
                sx={{
                  minWidth: { xs: "100%", sm: 150 },
                  "& .MuiOutlinedInput-root": { bgcolor: "background.paper", borderRadius: 3, minHeight: 46 },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <TuneRoundedIcon color="action" sx={{ fontSize: 19 }} />
                    </InputAdornment>
                  ),
                }}
              >
                {["All", "Easy", "Medium", "Hard"].map((item) => (
                  <MenuItem key={item} value={item}>{item === "All" ? "All levels" : item}</MenuItem>
                ))}
              </TextField>
            </Stack>
          </Stack>

          {tagCounts.length > 0 && (
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={1}
              sx={{ mb: 2.5 }}
            >
              <Typography sx={{ color: "text.secondary", fontSize: ".83rem", fontWeight: 700, flexShrink: 0 }}>
                TOPICS
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {tagCounts.slice(0, 16).map(([tag, count]) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <Chip
                      key={tag}
                      label={tag + " · " + count}
                      onClick={() => toggleTag(tag)}
                      variant={active ? "filled" : "outlined"}
                      sx={{
                        borderRadius: 2,
                        fontWeight: 650,
                        color: active ? "primary.contrastText" : "text.secondary",
                        bgcolor: active ? "primary.main" : "background.paper",
                        borderColor: active ? "primary.main" : "divider",
                        "&:hover": { bgcolor: active ? "primary.dark" : "action.hover" },
                      }}
                    />
                  );
                })}
              </Box>
            </Stack>
          )}

          {(search || difficulty !== "All" || selectedTags.length > 0) && (
            <Button
              onClick={clearFilters}
              size="small"
              sx={{ mb: 2, textTransform: "none", fontWeight: 700 }}
            >
              Clear filters
            </Button>
          )}

          {error && !loading && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {typeof error === "string" ? error : error?.message || "Could not load problems."}
            </Alert>
          )}

          {loading ? (
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" }, gap: 2 }}>
              {Array.from({ length: 6 }).map((_, index) => (
                <Paper key={index} elevation={0} sx={{ p: 2.5, border: 1, borderColor: "divider", borderRadius: 4 }}>
                  <Skeleton width="28%" height={28} />
                  <Skeleton width="75%" height={36} sx={{ mt: 1 }} />
                  <Skeleton height={52} />
                  <Skeleton width="55%" />
                </Paper>
              ))}
            </Box>
          ) : visibleQuestions.length > 0 ? (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  sm: "repeat(2, minmax(0, 1fr))",
                  lg: "repeat(3, minmax(0, 1fr))",
                },
                gap: { xs: 1.5, md: 2 },
              }}
            >
              {visibleQuestions.map((problem, index) => {
                const difficultyColor = getDifficultyColor(problem?.difficulty);
                const tags = Array.isArray(problem?.tags)
                  ? problem.tags.map((tag) => String(tag).trim()).filter(Boolean)
                  : [];
                const samples = Array.isArray(problem?.sampleTestCases)
                  ? problem.sampleTestCases.length
                  : 0;
                return (
                  <Paper
                    component="article"
                    key={problem?._id || problem?.title || index}
                    elevation={0}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                      p: { xs: 2.25, sm: 2.5 },
                      borderRadius: 4,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider",
                      transition: "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        borderColor: "primary.main",
                        boxShadow: "0 16px 36px rgba(0,0,0,.14)",
                      },
                      "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } },
                    }}
                  >
                    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                      <Chip
                        label={problem?.difficulty || "Unrated"}
                        color={difficultyColor}
                        variant="outlined"
                        size="small"
                        sx={{
                          fontWeight: 750,
                          
                          borderRadius: 1.5,
                        }}
                      />
                      <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 650 }}>
                        Challenge {String((currentPage - 1) * pageSize + index + 1).padStart(2, "0")}
                      </Typography>
                    </Stack>
                    <Typography
                      component="h3"
                      sx={{
                        mt: 2,
                        fontWeight: 800,
                        fontSize: "1.15rem",
                        color: "text.primary",
                        letterSpacing: "-.02em",
                      }}
                    >
                      {problem?.title || "Untitled problem"}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 1,
                        color: "text.secondary",
                        fontSize: ".9rem",
                        lineHeight: 1.65,
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        minHeight: "4.45em",
                      }}
                    >
                      {problem?.description || "Open this challenge to see the full problem statement."}
                    </Typography>
                    {tags.length > 0 && (
                      <Box sx={{ display: "flex", gap: 0.75, flexWrap: "wrap", mt: 1.75 }}>
                        {tags.slice(0, 3).map((tag) => (
                          <Typography
                            key={tag}
                            component="span"
                            sx={{ color: "text.secondary", bgcolor: "action.hover", px: 1, py: 0.45, borderRadius: 1.5, fontSize: ".72rem", fontWeight: 700 }}
                          >
                            {tag}
                          </Typography>
                        ))}
                        {tags.length > 3 && (
                          <Typography sx={{ color: "text.secondary", fontSize: ".72rem", alignSelf: "center" }}>
                            +{tags.length - 3}
                          </Typography>
                        )}
                      </Box>
                    )}
                    <Stack
                      direction="row"
                      spacing={2}
                      sx={{
                        mt: "auto",
                        pt: 2.25,
                        color: "text.secondary",
                        fontSize: ".78rem",
                      }}
                    >
                      {samples > 0 && (
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <DataObjectRoundedIcon sx={{ fontSize: 16 }} />
                          <span>{samples} {samples === 1 ? "sample" : "samples"}</span>
                        </Stack>
                      )}
                      {problem?.timeLimit && (
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <AccessTimeRoundedIcon sx={{ fontSize: 16 }} />
                          <span>{problem.timeLimit} ms</span>
                        </Stack>
                      )}
                    </Stack>
                    <Button
                      component={RouterLink}
                      to={"/problems/" + problem?._id}
                      endIcon={<ArrowForwardRoundedIcon />}
                      sx={{
                        mt: 2,
                        justifyContent: "space-between",
                        borderRadius: 2.5,
                        py: 1.1,
                        px: 1.5,
                        color: "primary.contrastText",
                        bgcolor: "primary.main",
                        fontWeight: 750,
                        textTransform: "none",
                        "&:hover": { bgcolor: "primary.dark" },
                      }}
                    >
                      Solve challenge
                    </Button>
                  </Paper>
                );
              })}
            </Box>
          ) : (
            <Paper
              elevation={0}
              sx={{ py: { xs: 6, md: 9 }, px: 3, textAlign: "center", border: 1, borderColor: "divider", borderRadius: 4 }}
            >
              <SearchRoundedIcon sx={{ fontSize: 42, color: "text.secondary" }} />
              <Typography component="h3" variant="h6" sx={{ mt: 1, fontWeight: 800 }}>
                {questions.length ? "No challenges match those filters" : "No challenges yet"}
              </Typography>
              <Typography sx={{ mt: 0.75, color: "text.secondary" }}>
                {questions.length ? "Try a different search or clear your filters." : "Check back soon for new problems to solve."}
              </Typography>
              {questions.length > 0 && (
                <Button onClick={clearFilters} sx={{ mt: 2, textTransform: "none", fontWeight: 750 }}>
                  Clear filters
                </Button>
              )}
            </Paper>
          )}

          {!loading && pageCount > 1 && (
            <Stack alignItems="center" sx={{ mt: 4 }}>
              <Pagination
                count={pageCount}
                page={currentPage}
                onChange={(_, nextPage) => {
                  setPage(nextPage);
                  document.getElementById("problem-library")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                color="primary"
                shape="rounded"
                siblingCount={0}
                boundaryCount={1}
                aria-label="Problem pages"
              />
            </Stack>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default Problems;
