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
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import SortRoundedIcon from "@mui/icons-material/SortRounded";
import { Link as RouterLink } from "react-router-dom";
import { getAllCourses } from "../../Api/CoursesApi";
import CourseCard from "./components/CourseCard";

const PAGE_SIZE = 9;

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [page, setPage] = useState(1);

  useEffect(() => {
    document.title = "CodeRoutine | Courses";
    let active = true;

    const loadCourses = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await getAllCourses();
        const data = Array.isArray(response?.data)
          ? response.data
          : Array.isArray(response?.data?.courses)
            ? response.data.courses
            : [];
        if (active) setCourses(data);
      } catch (loadError) {
        if (active) {
          setError(
            loadError?.response?.data?.message ||
              loadError?.message ||
              "We couldn’t load courses right now."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadCourses();
    return () => {
      active = false;
    };
  }, []);

  const topicOptions = useMemo(() => {
    const topics = new Map();
    courses.forEach((course) => {
      (Array.isArray(course?.topics) ? course.topics : []).forEach((topic) => {
        const title = String(topic?.title || "").trim();
        const key = title.toLowerCase();
        if (key) {
          const existing = topics.get(key);
          topics.set(key, {
            title: existing?.title || title,
            count: (existing?.count || 0) + 1,
          });
        }
      });
    });
    return [...topics.values()].sort((a, b) => b.count - a.count || a.title.localeCompare(b.title));
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    return courses
      .filter((course) => {
        const topics = Array.isArray(course?.topics) ? course.topics : [];
        const matchesSearch =
          !query ||
          [course?.title, course?.description, ...topics.map((topic) => topic?.title)]
            .filter(Boolean)
            .some((value) => String(value).toLowerCase().includes(query));
        const matchesTopic =
          !topicFilter ||
          topics.some(
            (topic) =>
              String(topic?.title || "").toLowerCase() === topicFilter.toLowerCase()
          );
        return matchesSearch && matchesTopic;
      })
      .sort((a, b) => {
        if (sortBy === "title-asc") {
          return String(a?.title || "").localeCompare(String(b?.title || ""));
        }
        if (sortBy === "title-desc") {
          return String(b?.title || "").localeCompare(String(a?.title || ""));
        }
        const dateA = new Date(a?.updatedAt || a?.createdAt || 0).getTime();
        const dateB = new Date(b?.updatedAt || b?.createdAt || 0).getTime();
        return (Number.isFinite(dateB) ? dateB : 0) - (Number.isFinite(dateA) ? dateA : 0);
      });
  }, [courses, search, topicFilter, sortBy]);

  const pageCount = Math.max(1, Math.ceil(filteredCourses.length / PAGE_SIZE));
  const visibleCourses = filteredCourses.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );
  const topicTotal = courses.reduce(
    (sum, course) =>
      sum + (Array.isArray(course?.topics) ? course.topics.length : 0),
    0
  );

  const clearFilters = () => {
    setSearch("");
    setTopicFilter("");
    setPage(1);
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        pb: { xs: 5, md: 9 },
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Container maxWidth="lg" sx={{ pt: { xs: 3, sm: 5, md: 7 } }}>
        <Paper
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            p: { xs: 3, sm: 4, md: 5.5 },
            borderRadius: { xs: 4, md: 5 },
            color: "#fff",
            background:
              "linear-gradient(120deg, #182342 0%, #274a69 56%, #398c88 100%)",
            boxShadow: "0 24px 56px rgba(26, 54, 76, .18)",
            "&::after": {
              content: '""',
              position: "absolute",
              width: { xs: 190, md: 330 },
              height: { xs: 190, md: 330 },
              right: { xs: -100, md: 30 },
              top: { xs: -120, md: -180 },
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
                icon={<AutoStoriesRoundedIcon sx={{ color: "inherit !important" }} />}
                label="Learn by building"
                sx={{
                  mb: 2,
                  color: "#d8fff4",
                  bgcolor: "rgba(255,255,255,.1)",
                  border: "1px solid rgba(255,255,255,.16)",
                  fontWeight: 700,
                }}
              />
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: "2.25rem", sm: "2.9rem", md: "3.45rem" },
                  lineHeight: 1.04,
                  letterSpacing: "-.05em",
                  fontWeight: 850,
                }}
              >
                Grow your skills,
                <Box component="span" sx={{ color: "#a8f2d4" }}> one course at a time.</Box>
              </Typography>
              <Typography
                sx={{
                  mt: 1.75,
                  maxWidth: 590,
                  color: "rgba(255,255,255,.76)",
                  lineHeight: 1.7,
                  fontSize: { xs: ".98rem", sm: "1.06rem" },
                }}
              >
                Explore practical learning paths, find a topic that interests you,
                and keep moving at your own pace.
              </Typography>
            </Box>
            <Button
              component={RouterLink}
              to="/courses/instructor"
              variant="outlined"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                minHeight: 48,
                px: 2.25,
                flexShrink: 0,
                borderRadius: 2.5,
                color: "#fff",
                borderColor: "rgba(255,255,255,.42)",
                fontWeight: 750,
                "&:hover": {
                  borderColor: "#fff",
                  bgcolor: "rgba(255,255,255,.08)",
                },
              }}
            >
              Teach a course
            </Button>
          </Stack>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: { xs: 1, sm: 1.5 },
              mt: 4,
              maxWidth: 660,
              position: "relative",
              zIndex: 1,
            }}
          >
            {[
              ["Courses", courses.length],
              ["Lessons", topicTotal],
              ["Topics", topicOptions.length],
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
                <Typography sx={{ fontSize: { xs: "1.4rem", sm: "1.7rem" }, fontWeight: 800 }}>
                  {loading ? "—" : value}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,.7)", fontSize: { xs: ".7rem", sm: ".8rem" } }}>
                  {label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Paper>

        <Paper
          component={RouterLink}
          to="/courses/data-structures-and-algorithms"
          elevation={0}
          sx={{
            display: "block",
            mt: { xs: 2.5, md: 3 },
            p: { xs: 2.5, sm: 3.25 },
            color: "#fff",
            textDecoration: "none",
            borderRadius: 3.5,
            background: "linear-gradient(120deg, #182342 0%, #274a69 56%, #398c88 100%)",
            transition: "transform .2s ease, box-shadow .2s ease",
            "&:hover": { transform: "translateY(-3px)", boxShadow: "0 18px 36px rgba(26,54,76,.22)" },
            "&:focus-visible": { outline: "3px solid", outlineColor: "primary.main", outlineOffset: 3 },
            "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } },
          }}
        >
          <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" spacing={2}>
            <Stack direction="row" alignItems="flex-start" spacing={1.5}>
              <Box sx={{ display: "grid", placeItems: "center", flexShrink: 0, width: 48, height: 48, borderRadius: 2.5, color: "#c6f7df", bgcolor: "rgba(198,247,223,.13)" }}>
                <AutoStoriesRoundedIcon />
              </Box>
              <Box>
                <Chip label="INTERACTIVE LEARNING PATH" size="small" sx={{ mb: 1, color: "#c6f7df", bgcolor: "rgba(198,247,223,.12)", fontWeight: 800, letterSpacing: ".06em" }} />
                <Typography component="h2" sx={{ fontSize: { xs: "1.2rem", sm: "1.45rem" }, fontWeight: 850, letterSpacing: "-.025em" }}>
                  Data Structures & Algorithms Academy
                </Typography>
                <Typography sx={{ mt: 0.55, maxWidth: 700, color: "rgba(255,255,255,.75)", lineHeight: 1.6 }}>
                  Explore a guided roadmap and interactive visual lessons for arrays, searching, sorting, trees, graphs, and more.
                </Typography>
              </Box>
            </Stack>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ flexShrink: 0, color: "#c6f7df", fontWeight: 800 }}>
              <Typography component="span" sx={{ fontWeight: 800 }}>Open academy</Typography>
              <ArrowForwardRoundedIcon />
            </Stack>
          </Stack>
        </Paper>

        <Box id="course-library" sx={{ mt: { xs: 4, md: 5.5 }, scrollMarginTop: 24 }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "stretch", md: "flex-end" }}
            justifyContent="space-between"
            spacing={2}
            sx={{ mb: 2.5 }}
          >
            <Box>
              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: "1.65rem", sm: "2rem" },
                  fontWeight: 850,
                  letterSpacing: "-.035em",
                }}
              >
                Explore courses
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.4 }}>
                {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"} available
              </Typography>
            </Box>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25}>
              <TextField
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search courses or lessons"
                aria-label="Search courses or lessons"
                size="small"
                sx={{
                  minWidth: { sm: 280 },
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
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label="Sort courses"
                sx={{
                  minWidth: { xs: "100%", sm: 180 },
                  "& .MuiOutlinedInput-root": {
                    bgcolor: "background.paper",
                    borderRadius: 3,
                    minHeight: 46,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SortRoundedIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="recent">Recently updated</MenuItem>
                <MenuItem value="title-asc">Title A–Z</MenuItem>
                <MenuItem value="title-desc">Title Z–A</MenuItem>
              </TextField>
            </Stack>
          </Stack>

          {topicOptions.length > 0 && (
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={1}
              sx={{ mb: 2.5 }}
            >
              <Typography sx={{ flexShrink: 0, color: "text.secondary", fontSize: ".8rem", fontWeight: 750 }}>
                LESSON TOPICS
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                {topicOptions.slice(0, 10).map((topic) => {
                  const selected =
                    topicFilter.toLowerCase() === topic.title.toLowerCase();
                  return (
                    <Chip
                      key={topic.title}
                      label={topic.title}
                      onClick={() => {
                        setTopicFilter(selected ? "" : topic.title);
                        setPage(1);
                      }}
                      color={selected ? "primary" : "default"}
                      variant={selected ? "filled" : "outlined"}
                      sx={{
                        maxWidth: 200,
                        borderRadius: 2,
                        fontWeight: 650,
                        bgcolor: selected ? undefined : "background.paper",
                      }}
                    />
                  );
                })}
              </Box>
            </Stack>
          )}

          {(search || topicFilter) && (
            <Button onClick={clearFilters} size="small" sx={{ mb: 1.5, textTransform: "none", fontWeight: 700 }}>
              Clear filters
            </Button>
          )}

          {error && (
            <Alert
              severity="error"
              sx={{ mb: 2 }}
              action={
                <Button
                  color="inherit"
                  size="small"
                  onClick={() => window.location.reload()}
                >
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          )}

          {loading ? (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" },
                gap: 2,
              }}
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <Paper key={index} elevation={0} sx={{ p: 2.5, border: 1, borderColor: "divider", borderRadius: 4 }}>
                  <Skeleton variant="rounded" height={130} />
                  <Skeleton width="72%" height={34} sx={{ mt: 1.5 }} />
                  <Skeleton height={56} />
                  <Skeleton width="45%" />
                </Paper>
              ))}
            </Box>
          ) : filteredCourses.length > 0 ? (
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
              {visibleCourses.map((course, index) => (
                <CourseCard
                  key={course?._id || course?.title || index}
                  course={course}
                  index={(page - 1) * PAGE_SIZE + index}
                />
              ))}
            </Box>
          ) : (
            <Paper
              elevation={0}
              sx={{
                py: { xs: 6, md: 8 },
                px: 3,
                textAlign: "center",
                border: 1,
                borderStyle: "dashed",
                borderColor: "divider",
                borderRadius: 4,
              }}
            >
              <SearchRoundedIcon sx={{ fontSize: 42, color: "text.secondary" }} />
              <Typography component="h3" variant="h6" sx={{ mt: 1, fontWeight: 800 }}>
                {error ? "Courses are unavailable" : courses.length ? "No courses match your search" : "No courses published yet"}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.75 }}>
                {courses.length ? "Try a different search or topic filter." : "New learning paths will appear here when they’re ready."}
              </Typography>
              {(search || topicFilter) && (
                <Button onClick={clearFilters} sx={{ mt: 1.5 }}>
                  Clear filters
                </Button>
              )}
            </Paper>
          )}

          {!loading && pageCount > 1 && (
            <Stack alignItems="center" sx={{ mt: 4 }}>
              <Pagination
                count={pageCount}
                page={page}
                onChange={(_, nextPage) => {
                  setPage(nextPage);
                  document
                    .getElementById("course-library")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                color="primary"
                shape="rounded"
                siblingCount={0}
                boundaryCount={1}
                aria-label="Course pages"
              />
            </Stack>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default CoursesPage;
