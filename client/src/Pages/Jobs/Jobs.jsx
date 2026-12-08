import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Container,
  Divider,
  FormControlLabel,
  FormGroup,
  Grid,
  InputAdornment,
  Paper,
  Slider,
  Stack,
  Tab,
  Tabs,
  TablePagination,
  TextField,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import {
  selectJobs,
  selectLoading,
  selectError,
  setFilters,
  setSelectedTab,
  selectFilters,
  selectSelectedTab,
} from "../../features/jobs/jobSlice";
import JobsLoader from "./Loading/JobsLoading";
import JobCard from "./JobCard";
import { Link } from "react-router-dom";
import { fetchJobs } from "../../features/jobs/jobActions";
import Error from "../../Component/Error";
import { ContextStore } from "../../Context/ContextStore";

const EMPTY_FILTERS = {
  title: "",
  location: "",
  employmentTypes: [],
  jobLevel: [],
  salaryRange: { min: null, max: null },
};

const getNumericSalary = (salary) => {
  if (salary === null || salary === undefined || salary === "") return null;
  const numericValue = Number(String(salary).replace(/,/g, "").match(/\d+(\.\d+)?/)?.[0]);
  return Number.isFinite(numericValue) ? numericValue : null;
};

const Jobs = () => {
  const dispatch = useDispatch();
  const jobs = useSelector(selectJobs) ?? [];
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const storedFilters = useSelector(selectFilters) ?? EMPTY_FILTERS;
  const filters = {
    ...EMPTY_FILTERS,
    ...storedFilters,
    employmentTypes: storedFilters.employmentTypes ?? [],
    jobLevel: storedFilters.jobLevel ?? [],
    salaryRange: { ...EMPTY_FILTERS.salaryRange, ...storedFilters.salaryRange },
  };
  const selectedTab = useSelector(selectSelectedTab) ?? 0;
  const { userData } = ContextStore();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const salaryValues = useMemo(
    () => jobs.map((job) => getNumericSalary(job?.salary)).filter((value) => value !== null),
    [jobs]
  );
  const minSalary = salaryValues.length ? Math.min(...salaryValues) : 0;
  const maxSalary = salaryValues.length ? Math.max(...salaryValues) : 0;
  const hasSalaryRange = salaryValues.length > 0 && minSalary < maxSalary;

  useEffect(() => {
    document.title = "CodeRoutine | Jobs";
    dispatch(fetchJobs());
  }, [dispatch]);

  const handleFilterChange = (event) => {
    const { name, value, checked } = event.target;
    let nextFilters = { ...filters };

    if (name === "employmentTypes" || name === "jobLevel") {
      const currentValues = filters[name];
      nextFilters[name] = checked
        ? [...currentValues, value]
        : currentValues.filter((item) => item !== value);
    } else {
      nextFilters[name] = value;
    }

    dispatch(setFilters(nextFilters));
    setPage(0);
  };

  const handleSalaryRangeChange = (event, value) => {
    dispatch(
      setFilters({
        ...filters,
        salaryRange: { min: value[0], max: value[1] },
      })
    );
    setPage(0);
  };

  const handleTabChange = (event, value) => {
    dispatch(setSelectedTab(value));
    setPage(0);
  };

  const filteredJobs = useMemo(
    () =>
      jobs.filter((job) => {
        const title = String(job?.title ?? "");
        const location = String(job?.location ?? "");
        const isTabMatch =
          selectedTab === 0 ||
          (selectedTab === 1 && job?.saved) ||
          (selectedTab === 2 && job?.applied);
        const salary = getNumericSalary(job?.salary);
        const hasActiveSalaryFilter =
          filters.salaryRange.min !== null || filters.salaryRange.max !== null;
        const matchesSalary =
          !hasActiveSalaryFilter ||
          (salary !== null &&
            (filters.salaryRange.min === null || salary >= filters.salaryRange.min) &&
            (filters.salaryRange.max === null || salary <= filters.salaryRange.max));

        return (
          isTabMatch &&
          (!filters.title || title.toLowerCase().includes(filters.title.toLowerCase())) &&
          (!filters.location || location.toLowerCase().includes(filters.location.toLowerCase())) &&
          (!filters.employmentTypes.length ||
            filters.employmentTypes.includes(job?.employmentType)) &&
          (!filters.jobLevel.length || filters.jobLevel.includes(job?.jobLevel)) &&
          matchesSalary
        );
      }),
    [jobs, selectedTab, filters]
  );
  const currentPage = Math.min(page, Math.max(0, Math.ceil(filteredJobs.length / rowsPerPage) - 1));

  const handleResetFilters = () => {
    dispatch(setFilters(EMPTY_FILTERS));
    setPage(0);
  };

  const handleChangePage = (event, nextPage) => setPage(nextPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (error) return <Error error={error} />;

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        pb: { xs: 7, md: 10 },
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Box
        component="section"
        aria-labelledby="jobs-title"
        sx={{
          position: "relative",
          overflow: "hidden",
          color: "white",
          background:
            "linear-gradient(120deg, #101a30 0%, #153353 62%, #14617a 100%)",
          "&::after": {
            content: '""',
            position: "absolute",
            width: { xs: 230, md: 400 },
            height: { xs: 230, md: 400 },
            border: "1px solid rgba(255,255,255,.1)",
            borderRadius: "50%",
            right: { xs: -120, md: "8%" },
            top: { xs: -110, md: -250 },
            boxShadow:
              "0 0 0 42px rgba(255,255,255,.025), 0 0 0 90px rgba(255,255,255,.02)",
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="xl" sx={{ position: "relative", py: { xs: 5, sm: 7, md: 9 } }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Chip
                icon={<BusinessCenterRoundedIcon />}
                label="FIND YOUR NEXT OPPORTUNITY"
                sx={{
                  mb: 2,
                  color: "#c5f36b",
                  bgcolor: "rgba(197,243,107,.1)",
                  border: "1px solid rgba(197,243,107,.25)",
                  fontWeight: 700,
                  letterSpacing: ".04em",
                  "& .MuiChip-icon": { color: "#c5f36b" },
                }}
              />
              <Typography
                id="jobs-title"
                component="h1"
                sx={{
                  fontSize: "clamp(2.4rem, 6vw, 4.4rem)",
                  lineHeight: 1.04,
                  fontWeight: 800,
                  letterSpacing: "-.05em",
                  maxWidth: 780,
                }}
              >
                Find work that moves you{" "}
                <Box component="span" sx={{ color: "#c5f36b" }}>
                  forward.
                </Box>
              </Typography>
              <Typography
                sx={{
                  mt: 2,
                  maxWidth: 620,
                  color: "rgba(235,243,255,.78)",
                  fontSize: { xs: "1rem", sm: "1.1rem" },
                  lineHeight: 1.7,
                }}
              >
                Discover opportunities built around your skills, your goals, and
                the way you want to work.
              </Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ mt: 3 }}
              >
                <Button
                  component="a"
                  href="#job-results"
                  variant="contained"
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{
                    minHeight: 48,
                    px: 2.5,
                    color: "#172238",
                    bgcolor: "#c5f36b",
                    fontWeight: 700,
                    "&:hover": { bgcolor: "#d4ff85" },
                  }}
                >
                  Browse open roles
                </Button>
                <Button
                  component={Link}
                  to={userData?.role === "admin" ? "/jobs/hiretalent" : "/jobs/signup"}
                  variant="outlined"
                  sx={{
                    minHeight: 48,
                    px: 2.5,
                    color: "white",
                    borderColor: "rgba(255,255,255,.38)",
                    "&:hover": {
                      borderColor: "white",
                      bgcolor: "rgba(255,255,255,.08)",
                    },
                  }}
                >
                  Hire talent
                </Button>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.5, sm: 3 },
                  borderRadius: 4,
                  color: "white",
                  bgcolor: "rgba(9,20,38,.48)",
                  border: "1px solid rgba(255,255,255,.14)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                      borderRadius: 2.5,
                      color: "#c5f36b",
                      bgcolor: "rgba(197,243,107,.12)",
                    }}
                  >
                    <LocationOnRoundedIcon />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ color: "rgba(235,243,255,.65)" }}>
                      A better search starts here
                    </Typography>
                    <Typography sx={{ fontWeight: 700 }}>
                      Filter by role, location, and more
                    </Typography>
                  </Box>
                </Stack>
                <Divider sx={{ my: 2, borderColor: "rgba(255,255,255,.14)" }} />
                <Typography variant="body2" sx={{ color: "rgba(235,243,255,.72)" }}>
                  Save roles for later, keep track of applications, and find
                  openings that fit your next step.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ pt: { xs: 4, md: 6 } }}>
        <Grid container spacing={{ xs: 2.5, lg: 3 }} alignItems="flex-start">
          <Grid item xs={12} lg={3.5}>
            <Paper
              component="aside"
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5 },
                border: 1,
                borderColor: "divider",
                borderRadius: 3,
                bgcolor: "background.paper",
              }}
            >
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <TuneRoundedIcon color="primary" />
                  <Typography component="h2" variant="h6" sx={{ fontWeight: 800 }}>
                    Refine your search
                  </Typography>
                </Stack>
                <Button size="small" onClick={handleResetFilters}>
                  Reset
                </Button>
              </Stack>

              <TextField
                name="title"
                label="Job title or keyword"
                value={filters.title}
                size="small"
                onChange={handleFilterChange}
                fullWidth
                placeholder="e.g. Frontend Engineer"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRoundedIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                name="location"
                label="Location"
                value={filters.location}
                size="small"
                onChange={handleFilterChange}
                fullWidth
                placeholder="City or remote"
                sx={{ mt: 1.5 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOnRoundedIcon fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                }}
              />

              <Divider sx={{ my: 2.5 }} />

              <Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="subtitle1" sx={{ fontWeight: 750 }}>
                    Salary range
                  </Typography>
                  {salaryValues.length > 0 && (
                    <Typography variant="caption" color="text.secondary">
                      INR
                    </Typography>
                  )}
                </Stack>
                {hasSalaryRange ? (
                  <>
                    <Slider
                      value={[
                        filters.salaryRange.min ?? minSalary,
                        filters.salaryRange.max ?? maxSalary,
                      ]}
                      onChange={handleSalaryRangeChange}
                      valueLabelDisplay="auto"
                      min={minSalary}
                      max={maxSalary}
                      step={Math.max(1, Math.round((maxSalary - minSalary) / 100))}
                      aria-label="Salary range"
                      sx={{ mt: 1 }}
                    />
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="caption" color="text.secondary">
                        ₹{filters.salaryRange.min ?? minSalary}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        ₹{filters.salaryRange.max ?? maxSalary}
                      </Typography>
                    </Stack>
                  </>
                ) : (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    Salary range isn’t available for these roles.
                  </Typography>
                )}
              </Box>

              <Divider sx={{ my: 2.5 }} />

              <FormGroup>
                <Typography variant="subtitle1" sx={{ mb: 0.5, fontWeight: 750 }}>
                  Employment type
                </Typography>
                {[
                  ["Full-Time", "Full-time"],
                  ["Part-Time", "Part-time"],
                  ["Contract", "Contract"],
                ].map(([value, label]) => (
                  <FormControlLabel
                    key={value}
                    control={
                      <Checkbox
                        name="employmentTypes"
                        value={value}
                        checked={filters.employmentTypes.includes(value)}
                        onChange={handleFilterChange}
                        size="small"
                      />
                    }
                    label={<Typography variant="body2">{label}</Typography>}
                    sx={{ mx: 0, my: -0.4 }}
                  />
                ))}
              </FormGroup>

              <Divider sx={{ my: 2.5 }} />

              <FormGroup>
                <Typography variant="subtitle1" sx={{ mb: 0.5, fontWeight: 750 }}>
                  Experience level
                </Typography>
                {[
                  ["Entry-Level", "Entry level"],
                  ["Mid-Level", "Mid level"],
                  ["Senior-Level", "Senior level"],
                ].map(([value, label]) => (
                  <FormControlLabel
                    key={value}
                    control={
                      <Checkbox
                        name="jobLevel"
                        value={value}
                        checked={filters.jobLevel.includes(value)}
                        onChange={handleFilterChange}
                        size="small"
                      />
                    }
                    label={<Typography variant="body2">{label}</Typography>}
                    sx={{ mx: 0, my: -0.4 }}
                  />
                ))}
              </FormGroup>
            </Paper>
          </Grid>

          <Grid item xs={12} lg={8.5} id="job-results">
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems={{ xs: "stretch", sm: "center" }}
              justifyContent="space-between"
              spacing={1.5}
              sx={{ mb: 2 }}
            >
              <Box>
                <Typography
                  component="h2"
                  sx={{
                    fontSize: "clamp(1.5rem, 3.5vw, 2rem)",
                    fontWeight: 800,
                    letterSpacing: "-.03em",
                  }}
                >
                  Find your next role
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {filteredJobs.length} {filteredJobs.length === 1 ? "opportunity" : "opportunities"} to explore
                </Typography>
              </Box>
              <Tabs
                value={selectedTab}
                onChange={handleTabChange}
                variant="scrollable"
                scrollButtons="auto"
                allowScrollButtonsMobile
                aria-label="Filter jobs by application status"
                sx={{
                  minHeight: 42,
                  "& .MuiTab-root": {
                    minHeight: 42,
                    minWidth: { xs: 105, sm: 120 },
                    px: 1.5,
                    textTransform: "none",
                    fontWeight: 700,
                  },
                }}
              >
                <Tab label="All jobs" />
                <Tab label="Saved" />
                <Tab label="Applied" />
              </Tabs>
            </Stack>

            {loading ? (
              <JobsLoader />
            ) : filteredJobs.length === 0 ? (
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
                <BusinessCenterRoundedIcon color="action" sx={{ fontSize: 38 }} />
                <Typography variant="h6" sx={{ mt: 1, fontWeight: 750 }}>
                  No roles match these filters
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                  Try a different keyword or reset your search.
                </Typography>
                <Button sx={{ mt: 1.5 }} onClick={handleResetFilters}>
                  Clear filters
                </Button>
              </Paper>
            ) : (
              <>
                <Stack spacing={1.75}>
                  {filteredJobs
                    .slice(currentPage * rowsPerPage, currentPage * rowsPerPage + rowsPerPage)
                    .map((job) => (
                      <JobCard key={job._id} job={job} />
                    ))}
                </Stack>
                <Paper
                  elevation={0}
                  sx={{
                    mt: 2,
                    overflow: "hidden",
                    border: 1,
                borderColor: "divider",
                    borderRadius: 2,
                    bgcolor: "background.paper",
                  }}
                >
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    component="div"
                    count={filteredJobs.length}
                    rowsPerPage={rowsPerPage}
                    page={currentPage}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    sx={{
                      "& .MuiTablePagination-toolbar": {
                        px: { xs: 1, sm: 2 },
                        flexWrap: { xs: "wrap", sm: "nowrap" },
                        justifyContent: "center",
                      },
                    }}
                  />
                </Paper>
              </>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Jobs;
