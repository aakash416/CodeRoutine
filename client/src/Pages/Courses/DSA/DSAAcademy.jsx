import React from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import MemoryRoundedIcon from "@mui/icons-material/MemoryRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import SkipNextRoundedIcon from "@mui/icons-material/SkipNextRounded";
import TimelineRoundedIcon from "@mui/icons-material/TimelineRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import DSATopicLab from "./DSATopicLab";
import { Link as RouterLink } from "react-router-dom";

const roadmap = [
  ["01", "Programming foundations", "Algorithms, data, references, and how programs use memory."],
  ["02", "Complexity analysis", "Compare how time and space grow as input size changes."],
  ["03", "Arrays", "Explore indexing, contiguous memory, updates, search, and traversal."],
  ["04", "Strings", "Work with characters, substrings, and pattern matching."],
  ["05", "Searching", "Use linear and binary search, then reason about their costs."],
  ["06", "Sorting", "Compare values and watch a sorting algorithm execute."],
  ["07", "Recursion and backtracking", "Trace recursive calls and explore decision paths."],
  ["08", "Linked lists", "Follow node references through linked structures."],
  ["09", "Stacks and queues", "Model ordered access with LIFO and FIFO operations."],
  ["10", "Hashing", "Understand keys, hash functions, and collision handling."],
  ["11", "Trees and search trees", "Explore hierarchy, traversal, and ordered lookup."],
  ["12", "Heaps and priority queues", "Organize values by priority and maintain heap order."],
  ["13", "Graphs", "Represent relationships and animate graph traversal."],
  ["14", "Greedy algorithms", "Make locally optimal choices and analyze when they work."],
  ["15", "Dynamic programming", "Reuse overlapping subproblems through tables and states."],
  ["16", "Advanced data structures", "See how disjoint sets combine and find groups."],
  ["17", "Advanced algorithms", "Trace shortest-path decisions across a weighted graph."],
  ["18", "Interview preparation", "Combine patterns in a guided, interview-style practice flow."],
];

const initialValues = [10, 20, 30, 40, 50];

const DSAAcademy = () => {
  const [values, setValues] = React.useState(initialValues);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [valueInput, setValueInput] = React.useState("");
  const [searchInput, setSearchInput] = React.useState("");
  const [status, setStatus] = React.useState(
    "Choose a memory cell or try an operation to see how the array changes."
  );
  const [isTraversing, setIsTraversing] = React.useState(false);
  const [selectedStage, setSelectedStage] = React.useState("03");

  React.useEffect(() => {
    document.title = "CodeRoutine | DSA Academy";
  }, []);

  React.useEffect(() => {
    if (!isTraversing || values.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setSelectedIndex((current) => (current + 1) % values.length);
    }, 750);
    return () => window.clearInterval(timer);
  }, [isTraversing, values.length]);

  React.useEffect(() => {
    if (isTraversing && values.length) {
      setStatus("Animated traversal is reading index " + selectedIndex + " (value " + values[selectedIndex] + ").");
    }
  }, [isTraversing, selectedIndex, values]);

  const addValue = () => {
    setIsTraversing(false);
    if (values.length >= 10) {
      setStatus("This learning visualizer supports up to 10 cells.");
      return;
    }
    if (valueInput.trim() === "" || !Number.isFinite(Number(valueInput))) {
      setStatus("Enter a number before adding a value.");
      return;
    }
    const nextValues = [...values, Number(valueInput)];
    setValues(nextValues);
    setSelectedIndex(nextValues.length - 1);
    setStatus(`Added ${Number(valueInput)} at index ${nextValues.length - 1}. Later values would shift right if inserted in the middle.`);
    setValueInput("");
  };

  const updateValue = () => {
    setIsTraversing(false);
    if (selectedIndex < 0 || selectedIndex >= values.length) {
      setStatus("Select a cell before updating a value.");
      return;
    }
    if (valueInput.trim() === "" || !Number.isFinite(Number(valueInput))) {
      setStatus("Enter a number before updating the selected value.");
      return;
    }
    const nextValues = values.map((value, index) =>
      index === selectedIndex ? Number(valueInput) : value
    );
    setValues(nextValues);
    setStatus(`Updated index ${selectedIndex}. In a fixed-size array, this replaces the value in its existing slot.`);
    setValueInput("");
  };

  const removeValue = () => {
    setIsTraversing(false);
    if (!values.length) {
      setStatus("The array is empty. Add a value to continue.");
      return;
    }
    const removed = values[selectedIndex];
    const nextValues = values.filter((_, index) => index !== selectedIndex);
    setValues(nextValues);
    setSelectedIndex(Math.max(0, Math.min(selectedIndex, nextValues.length - 1)));
    setStatus(`Removed ${removed} from index ${selectedIndex}. Values after that index shift one place left.`);
  };

  const searchValue = () => {
    setIsTraversing(false);
    if (searchInput.trim() === "" || !Number.isFinite(Number(searchInput))) {
      setStatus("Enter a number to search for.");
      return;
    }
    const foundAt = values.findIndex((value) => value === Number(searchInput));
    if (foundAt === -1) {
      setStatus(`${Number(searchInput)} is not in this array. A simple linear search checked each value.`);
      return;
    }
    setSelectedIndex(foundAt);
    setStatus(`Found ${Number(searchInput)} at index ${foundAt} after checking ${foundAt + 1} cell${foundAt === 0 ? "" : "s"}.`);
  };

  const traverseNext = () => {
    setIsTraversing(false);
    if (!values.length) {
      setStatus("Add a value before stepping through the array.");
      return;
    }
    const nextIndex = (selectedIndex + 1) % values.length;
    setSelectedIndex(nextIndex);
    setStatus(`Traversal moved to index ${nextIndex} and read value ${values[nextIndex]}.`);
  };

  const resetArray = () => {
    setIsTraversing(false);
    setValues(initialValues);
    setSelectedIndex(0);
    setValueInput("");
    setSearchInput("");
    setStatus("Reset to the example array. Select a cell to inspect its index and address.");
  };

  const randomizeArray = () => {
    setIsTraversing(false);
    const nextValues = Array.from({ length: 5 }, () => Math.floor(Math.random() * 89) + 10);
    setValues(nextValues);
    setSelectedIndex(0);
    setStatus("Created a new five-cell example. The displayed addresses are illustrative.");
  };

  return (
    <Box component="main" sx={{ minHeight: "100vh", pb: { xs: 6, md: 9 }, bgcolor: "background.default", color: "text.primary" }}>
      <Box
        component="section"
        aria-labelledby="dsa-title"
        sx={{
          position: "relative",
          overflow: "hidden",
          color: "#fff",
          background: "linear-gradient(125deg, #101a30 0%, #183b58 58%, #16766d 100%)",
          "&::after": {
            content: '""',
            position: "absolute",
            width: { xs: 240, md: 420 },
            height: { xs: 240, md: 420 },
            right: { xs: -140, md: "8%" },
            top: { xs: -150, md: -230 },
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,.15)",
            boxShadow: "0 0 0 42px rgba(255,255,255,.035), 0 0 0 84px rgba(255,255,255,.025)",
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: { xs: 5, sm: 7, md: 9 } }}>
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
            <Grid item xs={12} md={7}>
              <Stack spacing={2.25} sx={{ maxWidth: 720 }}>
                <Chip
                  icon={<AutoStoriesRoundedIcon />}
                  label="CODEROUTINE LEARNING PATH"
                  sx={{
                    alignSelf: "flex-start",
                    color: "#c6f7df",
                    bgcolor: "rgba(198,247,223,.1)",
                    border: "1px solid rgba(198,247,223,.25)",
                    fontWeight: 800,
                    letterSpacing: ".08em",
                    "& .MuiChip-icon": { color: "#c6f7df" },
                  }}
                />
                <Typography
                  id="dsa-title"
                  component="h1"
                  sx={{ fontSize: "clamp(2.45rem, 6vw, 4.5rem)", lineHeight: 1.02, fontWeight: 850, letterSpacing: "-.055em" }}
                >
                  Learn DSA by seeing it work.
                </Typography>
                <Typography sx={{ maxWidth: 620, color: "rgba(255,255,255,.78)", fontSize: { xs: "1rem", sm: "1.12rem" }, lineHeight: 1.75 }}>
                  Explore the learning path, then get hands-on with a memory visualizer that makes array operations easier to understand.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ pt: 0.5 }}>
                  <Button
                    href="#array-lab"
                    variant="contained"
                    endIcon={<ArrowForwardRoundedIcon />}
                    sx={{ minHeight: 48, px: 2.25, color: "#14342e", bgcolor: "#c6f7df", borderRadius: 2.5, fontWeight: 850, "&:hover": { bgcolor: "#e1fff0" } }}
                  >
                    Try the array lab
                  </Button>
                  <Button
                    component={RouterLink}
                    to="/problems"
                    variant="outlined"
                    sx={{ minHeight: 48, px: 2.25, color: "#fff", borderColor: "rgba(255,255,255,.4)", borderRadius: 2.5, "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,.08)" } }}
                  >
                    Practice problems
                  </Button>
                </Stack>
              </Stack>
            </Grid>
            <Grid item xs={12} md={5}>
              <Paper elevation={0} sx={{ maxWidth: 420, ml: { md: "auto" }, p: { xs: 2.5, sm: 3 }, border: "1px solid rgba(255,255,255,.16)", borderRadius: 4, color: "#fff", bgcolor: "rgba(10,24,41,.48)", backdropFilter: "blur(12px)" }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Box sx={{ display: "grid", placeItems: "center", width: 48, height: 48, flexShrink: 0, borderRadius: 2.5, color: "#c6f7df", bgcolor: "rgba(198,247,223,.12)" }}>
                    <MemoryRoundedIcon />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,.68)" }}>Start with a computer’s point of view</Typography>
                    <Typography sx={{ fontWeight: 850, fontSize: "1.1rem" }}>Values · indexes · memory</Typography>
                  </Box>
                </Stack>
                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 0.75, mt: 2.5 }}>
                  {[10, 20, 30, 40, 50].map((value, index) => (
                    <Box key={index} sx={{ minWidth: 0, textAlign: "center", p: 1, border: "1px solid rgba(255,255,255,.18)", borderRadius: 2, bgcolor: index === 2 ? "rgba(198,247,223,.14)" : "rgba(255,255,255,.05)" }}>
                      <Typography variant="caption" sx={{ color: "rgba(255,255,255,.56)" }}>{index}</Typography>
                      <Typography sx={{ fontWeight: 850 }}>{value}</Typography>
                    </Box>
                  ))}
                </Box>
                <Typography variant="caption" sx={{ display: "block", mt: 1.25, color: "rgba(255,255,255,.6)" }}>
                  A preview of your first interactive lesson
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 } }}>
        <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" spacing={1.5} sx={{ mb: 2.5 }}>
          <Box>
            <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 850, letterSpacing: ".14em" }}>THE LEARNING ROADMAP</Typography>
            <Typography component="h2" sx={{ mt: 0.35, fontSize: "clamp(1.7rem, 4vw, 2.4rem)", lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.04em" }}>
              A path from fundamentals to interviews
            </Typography>
          </Box>
          <Chip icon={<TimelineRoundedIcon />} label="18 stages" variant="outlined" />
        </Stack>
        <Typography color="text.secondary" sx={{ mb: 2.5, maxWidth: 720, lineHeight: 1.7 }}>
          Every stage opens an animated example. Use the controls to play, pause, or step through what the algorithm is doing, then return to any topic from the roadmap.
        </Typography>

        <Grid container spacing={1.5}>
          {roadmap.map(([number, title, description], index) => {
            const current = number === selectedStage;
            const foundational = index < 2;
            return (
              <Grid item xs={12} sm={6} md={4} key={number}>
                <Paper
                  component="button"
                  type="button"
                  onClick={() => {
                    setSelectedStage(number);
                    document.getElementById(number === "03" ? "array-lab" : "topic-lab")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  aria-label={"Open stage " + number + ": " + title}
                  elevation={0}
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.5,
                    width: "100%",
                    height: "100%",
                    p: { xs: 1.75, sm: 2 },
                    textAlign: "left",
                    color: "text.primary",
                    font: "inherit",
                    cursor: "pointer",
                    border: 1,
                    borderColor: current ? "primary.main" : "divider",
                    borderRadius: 3,
                    bgcolor: current ? "action.hover" : "background.paper",
                    transition: "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
                    "&:hover": { transform: "translateY(-2px)", borderColor: "primary.main", boxShadow: "0 8px 20px rgba(0,0,0,.08)" },
                    "&:focus-visible": { outline: "3px solid", outlineColor: "primary.main", outlineOffset: 2 },
                    "@media (prefers-reduced-motion: reduce)": { transition: "none", "&:hover": { transform: "none" } },
                  }}
                >
                  <Box sx={{ display: "grid", placeItems: "center", flexShrink: 0, width: 38, height: 38, borderRadius: 2, bgcolor: current ? "primary.main" : "action.hover", color: current ? "primary.contrastText" : "text.secondary", fontSize: ".8rem", fontWeight: 850 }}>
                    {number}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Stack direction="row" alignItems="center" spacing={0.75} flexWrap="wrap" useFlexGap>
                      <Typography component="span" sx={{ fontWeight: 850, lineHeight: 1.3 }}>{title}</Typography>
                      {current && <Chip size="small" label="Selected" color="primary" />}
                      {foundational && !current && <Chip size="small" label="Core" variant="outlined" />}
                    </Stack>
                    <Typography component="span" variant="body2" color="text.secondary" sx={{ display: "block", mt: 0.55, lineHeight: 1.55 }}>{description}</Typography>
                  </Box>
                </Paper>
              </Grid>
            );
          })}
        </Grid>

        <Box id="array-lab" component="section" aria-labelledby="array-lab-title" sx={{ pt: { xs: 5, md: 7 }, scrollMarginTop: 24 }}>
          <Stack direction={{ xs: "column", md: "row" }} alignItems={{ xs: "flex-start", md: "flex-end" }} justifyContent="space-between" spacing={1.5} sx={{ mb: 2.5 }}>
            <Box>
              <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 850, letterSpacing: ".14em" }}>STAGE 03 · ARRAYS</Typography>
              <Typography id="array-lab-title" component="h2" sx={{ mt: 0.35, fontSize: "clamp(1.7rem, 4vw, 2.4rem)", lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.04em" }}>
                See an array in memory
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.7, maxWidth: 720, lineHeight: 1.7 }}>
                Select a cell and use the controls to add, update, remove, search, or traverse values.
              </Typography>
            </Box>
            <Chip icon={<CodeRoundedIcon />} label="Interactive lesson" color="primary" variant="outlined" />
          </Stack>

          <Grid container spacing={2}>
            <Grid item xs={12} lg={8}>
              <Paper elevation={0} sx={{ p: { xs: 2, sm: 3 }, border: 1, borderColor: "divider", borderRadius: 3.5, bgcolor: "background.paper" }}>
                <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "stretch", sm: "center" }} justifyContent="space-between" spacing={1.25} sx={{ mb: 2 }}>
                  <Box>
                    <Typography sx={{ fontWeight: 850 }}>Array memory map</Typography>
                    <Typography variant="body2" color="text.secondary">Base address: 1000 · Element size: 4 bytes</Typography>
                  </Box>
                  <Button onClick={resetArray} startIcon={<RefreshRoundedIcon />} size="small" sx={{ alignSelf: { xs: "flex-start", sm: "center" } }}>Reset example</Button>
                </Stack>

                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(92px, 1fr))", gap: 1 }}>
                  {values.map((value, index) => {
                    const selected = selectedIndex === index;
                    return (
                      <Button
                        key={index}
                        onClick={() => {
                          setSelectedIndex(index);
                          setStatus(`Selected index ${index}. The illustrative address is ${1000 + index * 4}.`);
                        }}
                        aria-pressed={selected}
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 0.3,
                          minWidth: 0,
                          py: 1.5,
                          px: 1,
                          border: "1px solid",
                          borderColor: selected ? "primary.main" : "divider",
                          borderRadius: 2.5,
                          bgcolor: selected ? "action.selected" : "background.paper",
                          color: "text.primary",
                          "&:hover": { bgcolor: "action.hover", borderColor: "primary.main" },
                        }}
                      >
                        <Typography variant="caption" color="text.secondary">INDEX {index}</Typography>
                        <Typography sx={{ fontSize: "1.3rem", fontWeight: 900, lineHeight: 1.2 }}>{value}</Typography>
                        <Typography variant="caption" sx={{ color: selected ? "primary.main" : "text.secondary" }}>{1000 + index * 4}</Typography>
                      </Button>
                    );
                  })}
                  {!values.length && (
                    <Paper variant="outlined" sx={{ gridColumn: "1 / -1", p: 3, textAlign: "center", borderRadius: 2.5 }}>
                      <Typography color="text.secondary">No values yet. Add one to restart the array.</Typography>
                    </Paper>
                  )}
                </Box>

                <Stack direction="row" justifyContent="space-between" spacing={1} sx={{ mt: 1 }}>
                  <Typography variant="caption" color="text.secondary">Index</Typography>
                  <Typography variant="caption" color="text.secondary">Value</Typography>
                  <Typography variant="caption" color="text.secondary">Illustrative address (bytes)</Typography>
                </Stack>

                <Alert severity="info" icon={false} sx={{ mt: 2, borderRadius: 2.5, lineHeight: 1.6 }}>
                  `Address = base address + (index × element size)` · These example addresses explain contiguous layout; actual addresses depend on the runtime and element type.
                </Alert>

                <Grid container spacing={1} sx={{ mt: 1 }}>
                  <Grid item xs={12} sm={6} md={5}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      label="Value"
                      value={valueInput}
                      onChange={(event) => setValueInput(event.target.value)}
                      inputProps={{ "aria-label": "Value to add or use for update" }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6} md={7}>
                    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ height: "100%" }}>
                      <Button onClick={addValue} startIcon={<AddRoundedIcon />} variant="contained" disabled={values.length >= 10}>Add</Button>
                      <Button onClick={updateValue} startIcon={<EditRoundedIcon />} variant="outlined" disabled={!values.length}>Update selected</Button>
                      <Button onClick={removeValue} startIcon={<RemoveRoundedIcon />} variant="outlined" disabled={!values.length}>Remove</Button>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      label="Search value"
                      value={searchInput}
                      onChange={(event) => setSearchInput(event.target.value)}
                      onKeyDown={(event) => { if (event.key === "Enter") searchValue(); }}
                      InputProps={{
                        endAdornment: (
                          <Button onClick={searchValue} aria-label="Search array values" sx={{ minWidth: 40, px: 1 }}>
                            <SearchRoundedIcon fontSize="small" />
                          </Button>
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                      <Button onClick={() => { setIsTraversing((current) => !current); setStatus(isTraversing ? "Traversal paused." : "Animated traversal is moving through the array."); }} startIcon={isTraversing ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />} variant="outlined" disabled={values.length < 2}>{isTraversing ? "Pause" : "Animate traversal"}</Button>
                      <Button onClick={traverseNext} startIcon={<SkipNextRoundedIcon />} variant="outlined" disabled={!values.length}>Step</Button>
                      <Button onClick={randomizeArray} startIcon={<RefreshRoundedIcon />} variant="text">Randomize</Button>
                    </Stack>
                  </Grid>
                </Grid>

                <Alert severity="info" icon={<CodeRoundedIcon />} sx={{ mt: 2, borderRadius: 2.5 }}>
                  {status}
                </Alert>
              </Paper>
            </Grid>

            <Grid item xs={12} lg={4}>
              <Stack spacing={2}>
                <Paper elevation={0} sx={{ p: { xs: 2.25, sm: 2.75 }, border: 1, borderColor: "divider", borderRadius: 3.5, bgcolor: "background.paper" }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <MemoryRoundedIcon color="primary" />
                    <Typography sx={{ fontWeight: 850 }}>What the computer is doing</Typography>
                  </Stack>
                  <Stack spacing={1.5} sx={{ mt: 2 }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">WHY THE ADDRESS MOVES</Typography>
                      <Typography variant="body2" sx={{ mt: 0.3, lineHeight: 1.6 }}>
                        Array values sit next to each other conceptually. Each index advances by one element size, which makes direct indexing constant time.
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">SELECTED CELL</Typography>
                      <Typography sx={{ mt: 0.3, fontWeight: 800 }}>
                        {values.length && selectedIndex < values.length
                          ? `index ${selectedIndex} → value ${values[selectedIndex]} → address ${1000 + selectedIndex * 4}`
                          : "Select or add a cell to inspect it"}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>

                <Paper elevation={0} sx={{ p: { xs: 2.25, sm: 2.75 }, border: 1, borderColor: "divider", borderRadius: 3.5, bgcolor: "background.paper" }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <TimelineRoundedIcon color="primary" />
                    <Typography sx={{ fontWeight: 850 }}>Operation costs</Typography>
                  </Stack>
                  <Stack spacing={1.25} sx={{ mt: 2 }}>
                    {[
                      ["Read or update by index", "O(1)"],
                      ["Search without ordering", "O(n)"],
                      ["Insert or remove in the middle", "O(n)"],
                    ].map(([label, complexity]) => (
                      <Stack key={label} direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                        <Typography variant="body2" color="text.secondary">{label}</Typography>
                        <Chip size="small" label={complexity} variant="outlined" sx={{ fontFamily: "monospace", fontWeight: 800 }} />
                      </Stack>
                    ))}
                  </Stack>
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.5, lineHeight: 1.5 }}>
                    Costs describe how work grows with the number of elements; insertion at the end is shown as an append in this simplified visualizer.
                  </Typography>
                </Paper>

                <Paper elevation={0} sx={{ p: { xs: 2.25, sm: 2.75 }, borderRadius: 3.5, color: "text.primary", bgcolor: "action.hover" }}>
                  <Typography sx={{ fontWeight: 850 }}>Keep learning</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.6, lineHeight: 1.6 }}>
                    Ready for coding practice? Try a problem and apply what you learned.
                  </Typography>
                  <Button component={RouterLink} to="/problems" endIcon={<ArrowForwardRoundedIcon />} sx={{ mt: 1.25, fontWeight: 800 }}>
                    Explore problems
                  </Button>
                </Paper>
              </Stack>
            </Grid>
          </Grid>
        </Box>
        <DSATopicLab selectedStage={selectedStage} onSelectStage={setSelectedStage} />
      </Container>
    </Box>
  );
};

export default DSAAcademy;
