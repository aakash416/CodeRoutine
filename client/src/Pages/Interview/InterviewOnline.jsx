import React from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Grid,
  IconButton,
  LinearProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import LightbulbRoundedIcon from "@mui/icons-material/LightbulbRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import RecordVoiceOverRoundedIcon from "@mui/icons-material/RecordVoiceOverRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import TimerRoundedIcon from "@mui/icons-material/TimerRounded";
import TipsAndUpdatesRoundedIcon from "@mui/icons-material/TipsAndUpdatesRounded";
import { Link as RouterLink } from "react-router-dom";

const tracks = [
  {
    id: "technical",
    label: "Technical",
    description: "Explain your reasoning as you solve.",
    icon: <CodeRoundedIcon />,
    accent: "#d7e7ff",
    questions: [
      {
        id: "two-sum",
        title: "Find a pair that adds to a target",
        prompt: "Given an integer array and a target value, return the indices of two numbers that add up to the target. How would you solve it efficiently?",
        time: "15 min",
        level: "Core patterns",
        hints: ["Clarify whether one value can be reused.", "Start with a simple approach, then use a hash map.", "Explain the time and space trade-off."],
      },
      {
        id: "rate-limit",
        title: "Design a rate limiter",
        prompt: "How would you limit requests per user while supporting a distributed service with multiple application servers?",
        time: "20 min",
        level: "Systems thinking",
        hints: ["Ask about limits, bursts, and consistency.", "Compare fixed window, sliding window, and token bucket.", "Discuss storage, latency, and failure behavior."],
      },
      {
        id: "debug",
        title: "Debug a slow endpoint",
        prompt: "An endpoint that usually responds in 100 ms now takes 2 seconds. Walk through how you would investigate it.",
        time: "12 min",
        level: "Communication",
        hints: ["Establish what changed and who is affected.", "Use metrics and traces to narrow the bottleneck.", "Explain how you would verify a fix."],
      },
    ],
  },
  {
    id: "behavioral",
    label: "Behavioral",
    description: "Build a clear story from real experience.",
    icon: <RecordVoiceOverRoundedIcon />,
    accent: "#e3dcff",
    questions: [
      {
        id: "conflict",
        title: "Navigate a disagreement",
        prompt: "Tell me about a time you disagreed with a teammate about how to approach a project. What did you do, and what happened?",
        time: "10 min",
        level: "STAR framework",
        hints: ["Set the scene and your responsibility briefly.", "Focus on the actions you took to understand and resolve it.", "End with the result and what you learned."],
      },
      {
        id: "setback",
        title: "Learn from a setback",
        prompt: "Describe a project that did not go as planned. How did you respond, and what would you do differently now?",
        time: "10 min",
        level: "Reflection",
        hints: ["Choose a specific example you can own.", "Explain the decision or change you made.", "Be direct about the lesson, without blaming others."],
      },
      {
        id: "impact",
        title: "Show your impact",
        prompt: "Tell me about a piece of work you are proud of. How did you know it made a difference?",
        time: "10 min",
        level: "Results",
        hints: ["Name the user or team problem.", "Separate your contribution from the team outcome.", "Use a concrete result or signal where possible."],
      },
    ],
  },
  {
    id: "system-design",
    label: "System design",
    description: "Explore scale, trade-offs, and failure cases.",
    icon: <AccountTreeRoundedIcon />,
    accent: "#c9f3e8",
    questions: [
      {
        id: "url-shortener",
        title: "Design a URL shortener",
        prompt: "Design a service that turns long URLs into short links and redirects users reliably at high read volume.",
        time: "25 min",
        level: "Architecture",
        hints: ["Clarify traffic, retention, and analytics needs.", "Sketch the create and redirect request paths.", "Compare key generation, caching, and storage choices."],
      },
      {
        id: "notifications",
        title: "Design notifications",
        prompt: "Design a notification service that delivers email, push, and in-app messages without overwhelming users.",
        time: "25 min",
        level: "Architecture",
        hints: ["Identify producers, preferences, and delivery guarantees.", "Separate ingestion from channel workers.", "Discuss retries, ordering, deduplication, and observability."],
      },
      {
        id: "feed",
        title: "Design an activity feed",
        prompt: "Design a personalized activity feed for users who follow many accounts, including a few very high-volume accounts.",
        time: "25 min",
        level: "Trade-offs",
        hints: ["Estimate read/write patterns and freshness needs.", "Compare fan-out on write and fan-out on read.", "Plan for ranking, pagination, and hot accounts."],
      },
    ],
  },
  {
    id: "career",
    label: "Career",
    description: "Connect your experience to the role.",
    icon: <LightbulbRoundedIcon />,
    accent: "#ffe9c8",
    questions: [
      {
        id: "project",
        title: "Explain a project you owned",
        prompt: "Choose a project that shows how you work. Explain the problem, your decisions, and the outcome to someone outside your specialty.",
        time: "8 min",
        level: "Storytelling",
        hints: ["Lead with the user problem, not the technology list.", "Explain one important decision and its trade-off.", "Close with the result and your individual contribution."],
      },
      {
        id: "motivation",
        title: "Why this team?",
        prompt: "What interests you about this role, and how does it connect to the work you want to do next?",
        time: "8 min",
        level: "Role fit",
        hints: ["Connect a real part of the role to your experience.", "Be specific about what you want to learn or contribute.", "Keep the answer grounded in the company and team."],
      },
      {
        id: "questions",
        title: "Ask a useful question",
        prompt: "What would you ask the interviewer to understand how this team defines success?",
        time: "5 min",
        level: "Your questions",
        hints: ["Ask about a real decision or team practice.", "Keep the question open-ended.", "Listen for details you can use in a follow-up."],
      },
    ],
  },
];

const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
};

const InterviewOnline = () => {
  const [activeTrackId, setActiveTrackId] = React.useState("technical");
  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [notesByQuestion, setNotesByQuestion] = React.useState({});
  const [checkedByQuestion, setCheckedByQuestion] = React.useState({});
  const [completedQuestions, setCompletedQuestions] = React.useState([]);
  const [duration, setDuration] = React.useState(10);
  const [secondsLeft, setSecondsLeft] = React.useState(600);
  const [timerRunning, setTimerRunning] = React.useState(false);

  React.useEffect(() => {
    document.title = "CodeRoutine | Interview Preparation";
  }, []);

  React.useEffect(() => {
    if (!timerRunning) return undefined;
    const timer = window.setInterval(() => {
      setSecondsLeft((seconds) => Math.max(0, seconds - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timerRunning]);

  React.useEffect(() => {
    if (secondsLeft === 0) setTimerRunning(false);
  }, [secondsLeft]);

  const activeTrack = tracks.find((track) => track.id === activeTrackId) || tracks[0];
  const activeQuestion = activeTrack.questions[questionIndex] || activeTrack.questions[0];
  const notes = notesByQuestion[activeQuestion.id] || "";
  const checkedTips = checkedByQuestion[activeQuestion.id] || [];
  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;
  const answerProgress = Math.min(100, Math.round((wordCount / 70) * 100));
  const isCompleted = completedQuestions.includes(activeQuestion.id);

  const chooseTrack = (trackId) => {
    setActiveTrackId(trackId);
    setQuestionIndex(0);
  };

  const goToQuestion = (nextIndex) => {
    const count = activeTrack.questions.length;
    setQuestionIndex((nextIndex + count) % count);
  };

  const shuffleQuestion = () => {
    const count = activeTrack.questions.length;
    if (count < 2) return;
    const offset = 1 + Math.floor(Math.random() * (count - 1));
    goToQuestion(questionIndex + offset);
  };

  const setTimerDuration = (minutes) => {
    setDuration(minutes);
    setSecondsLeft(minutes * 60);
    setTimerRunning(false);
  };

  const startTimer = () => {
    if (secondsLeft === 0) setSecondsLeft(duration * 60);
    setTimerRunning(true);
    document.getElementById("practice-studio")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleTip = (tipIndex) => {
    setCheckedByQuestion((current) => {
      const previous = current[activeQuestion.id] || [];
      const next = previous.includes(tipIndex)
        ? previous.filter((index) => index !== tipIndex)
        : [...previous, tipIndex];
      return { ...current, [activeQuestion.id]: next };
    });
  };

  const markComplete = () => {
    if (notes.trim().length < 10) return;
    setCompletedQuestions((current) =>
      current.includes(activeQuestion.id) ? current : [...current, activeQuestion.id]
    );
    setTimerRunning(false);
  };

  const startNewQuestion = () => {
    setTimerRunning(false);
    setTimerDuration(10);
    setQuestionIndex(0);
    setActiveTrackId("technical");
  };

  return (
    <Box component="main" sx={{ minHeight: "100%", pb: { xs: 6, md: 10 }, bgcolor: "background.default", color: "text.primary" }}>
      <Box
        component="section"
        aria-labelledby="interview-title"
        sx={{
          position: "relative",
          overflow: "hidden",
          color: "#fff",
          background: "linear-gradient(125deg, #111a30 0%, #23385c 55%, #16776e 100%)",
          "&::before": {
            content: '""',
            position: "absolute",
            width: { xs: 250, md: 430 },
            height: { xs: 250, md: 430 },
            right: { xs: -145, md: "8%" },
            top: { xs: -150, md: -250 },
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,.14)",
            boxShadow: "0 0 0 44px rgba(255,255,255,.035), 0 0 0 90px rgba(255,255,255,.025)",
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: { xs: 5, sm: 7, md: 8 } }}>
          <Grid container spacing={{ xs: 4, md: 5 }} alignItems="center">
            <Grid item xs={12} md={7}>
              <Stack spacing={2.25} sx={{ maxWidth: 700 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ color: "#c9f3e8" }}>
                  <AutoAwesomeRoundedIcon fontSize="small" />
                  <Typography variant="overline" sx={{ fontWeight: 850, letterSpacing: ".14em" }}>
                    INTERVIEW PREP STUDIO
                  </Typography>
                </Stack>
                <Typography
                  id="interview-title"
                  component="h1"
                  sx={{ fontSize: "clamp(2.35rem, 6vw, 4.2rem)", lineHeight: 1.03, fontWeight: 850, letterSpacing: "-.055em", maxWidth: 680 }}
                >
                  Make your next answer your best one.
                </Typography>
                <Typography sx={{ maxWidth: 610, color: "rgba(255,255,255,.77)", fontSize: { xs: "1rem", sm: "1.12rem" }, lineHeight: 1.75 }}>
                  Pick a track, work through a real prompt, and shape your response with a little focused practice.
                </Typography>
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ pt: 0.25 }}>
                  <Chip label={completedQuestions.length + " prompts completed"} sx={{ color: "#fff", bgcolor: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.15)", fontWeight: 700 }} />
                  <Chip label="Your notes stay in this session" sx={{ color: "#fff", bgcolor: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.15)" }} />
                </Stack>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ pt: 0.5 }}>
                  <Button
                    onClick={startTimer}
                    variant="contained"
                    startIcon={<PlayArrowRoundedIcon />}
                    sx={{ minHeight: 48, px: 2.25, color: "#14332f", bgcolor: "#c9f3e8", borderRadius: 2.5, fontWeight: 850, "&:hover": { bgcolor: "#e1fff5" } }}
                  >
                    {timerRunning ? "Continue practice" : "Start a practice session"}
                  </Button>
                  <Button
                    component={RouterLink}
                    to="/interview/assessment"
                    variant="outlined"
                    sx={{ minHeight: 48, px: 2.25, color: "#fff", borderColor: "rgba(255,255,255,.42)", borderRadius: 2.5, "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,.08)" } }}
                  >
                    Browse mock assessments
                  </Button>
                </Stack>
              </Stack>
            </Grid>

            <Grid item xs={12} md={5}>
              <Paper elevation={0} sx={{ maxWidth: 410, ml: { md: "auto" }, p: { xs: 2.5, sm: 3 }, border: "1px solid rgba(255,255,255,.17)", borderRadius: 4, color: "#fff", bgcolor: "rgba(12,22,42,.5)", backdropFilter: "blur(12px)" }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                  <Stack direction="row" alignItems="center" spacing={1.25}>
                    <Box sx={{ display: "grid", placeItems: "center", width: 44, height: 44, flexShrink: 0, borderRadius: 2.5, color: "#c9f3e8", bgcolor: "rgba(201,243,232,.12)" }}>
                      <TimerRoundedIcon />
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ color: "rgba(255,255,255,.68)" }}>Focused practice timer</Typography>
                      <Typography sx={{ fontWeight: 850 }}>Choose your pace</Typography>
                    </Box>
                  </Stack>
                  <Typography aria-live="polite" sx={{ fontFamily: "monospace", fontSize: { xs: "1.55rem", sm: "1.8rem" }, fontWeight: 900, letterSpacing: "-.04em" }}>
                    {formatTime(secondsLeft)}
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={0.75} sx={{ mt: 2.25 }}>
                  {[5, 10, 15].map((minutes) => (
                    <Button key={minutes} onClick={() => setTimerDuration(minutes)} size="small" variant={duration === minutes ? "contained" : "outlined"} sx={{ minWidth: 0, flex: 1, color: duration === minutes ? "#163532" : "#fff", borderColor: "rgba(255,255,255,.28)", bgcolor: duration === minutes ? "#c9f3e8" : "transparent", "&:hover": { bgcolor: duration === minutes ? "#e1fff5" : "rgba(255,255,255,.08)" } }}>
                      {minutes} min
                    </Button>
                  ))}
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mt: 1.25 }}>
                  <Button onClick={() => {
                    if (secondsLeft === 0) setSecondsLeft(duration * 60);
                    setTimerRunning((current) => !current);
                  }} fullWidth variant="contained" startIcon={timerRunning ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />} sx={{ minHeight: 42, borderRadius: 2.5, color: "#14332f", bgcolor: "#c9f3e8", fontWeight: 850, "&:hover": { bgcolor: "#e1fff5" } }}>
                    {timerRunning ? "Pause" : "Start"}
                  </Button>
                  <IconButton aria-label="Reset practice timer" onClick={() => { setTimerRunning(false); setSecondsLeft(duration * 60); }} sx={{ color: "#fff", border: "1px solid rgba(255,255,255,.24)", borderRadius: 2.5 }}>
                    <RestartAltRoundedIcon />
                  </IconButton>
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container id="practice-studio" component="section" maxWidth="lg" sx={{ pt: { xs: 4, md: 6 }, scrollMarginTop: 24 }} aria-labelledby="studio-title">
        <Stack direction={{ xs: "column", md: "row" }} alignItems={{ xs: "flex-start", md: "flex-end" }} justifyContent="space-between" spacing={1.75} sx={{ mb: 2.5 }}>
          <Box>
            <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 850, letterSpacing: ".14em" }}>CHOOSE YOUR PRACTICE TRACK</Typography>
            <Typography id="studio-title" component="h2" sx={{ mt: 0.35, fontSize: "clamp(1.8rem, 4vw, 2.55rem)", lineHeight: 1.12, fontWeight: 900, letterSpacing: "-.045em" }}>
              Your practice workspace
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.65, lineHeight: 1.65 }}>
              Switch tracks or move between prompts whenever you are ready.
            </Typography>
          </Box>
          <Button onClick={startNewQuestion} startIcon={<RefreshRoundedIcon />} sx={{ minHeight: 42, fontWeight: 800 }}>
            Start fresh
          </Button>
        </Stack>

        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2.5 }} aria-label="Practice tracks">
          {tracks.map((track) => (
            <Chip
              key={track.id}
              clickable
              icon={track.icon}
              label={track.label}
              onClick={() => chooseTrack(track.id)}
              color={activeTrackId === track.id ? "primary" : "default"}
              variant={activeTrackId === track.id ? "filled" : "outlined"}
              sx={{ minHeight: 40, px: 0.5, fontWeight: 800, "& .MuiChip-icon": { color: activeTrackId === track.id ? "inherit" : "text.secondary" } }}
            />
          ))}
        </Stack>

        <Grid container spacing={2}>
          <Grid item xs={12} md={7}>
            <Paper
              elevation={0}
              sx={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                minHeight: { xs: 385, md: 480 },
                p: { xs: 2.5, sm: 3.25 },
                overflow: "hidden",
                border: 1,
                borderColor: "divider",
                borderRadius: 4,
                bgcolor: "background.paper",
                "&::before": { content: '""', position: "absolute", top: 0, left: 0, width: 5, height: "100%", bgcolor: "primary.main" },
              }}
            >
              <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Box sx={{ display: "grid", placeItems: "center", width: 42, height: 42, borderRadius: 2.5, bgcolor: "action.hover", color: "primary.main" }}>{activeTrack.icon}</Box>
                  <Box>
                    <Typography variant="overline" sx={{ color: "primary.main", fontWeight: 850, letterSpacing: ".1em" }}>{activeTrack.label} · {activeQuestion.level}</Typography>
                    <Typography variant="caption" color="text.secondary">{activeQuestion.time} exercise</Typography>
                  </Box>
                </Stack>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <IconButton aria-label="Previous prompt" onClick={() => goToQuestion(questionIndex - 1)} size="small"><ChevronLeftRoundedIcon /></IconButton>
                  <Typography variant="caption" color="text.secondary" sx={{ minWidth: 44, textAlign: "center" }}>{questionIndex + 1} / {activeTrack.questions.length}</Typography>
                  <IconButton aria-label="Next prompt" onClick={() => goToQuestion(questionIndex + 1)} size="small"><ChevronRightRoundedIcon /></IconButton>
                </Stack>
              </Stack>

              <Divider sx={{ my: 2.5 }} />
              <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1} useFlexGap flexWrap="wrap">
                <Chip size="small" label={isCompleted ? "Completed" : "Practice prompt"} color={isCompleted ? "success" : "default"} variant="outlined" />
                <Button onClick={shuffleQuestion} size="small" startIcon={<AutoAwesomeRoundedIcon />} sx={{ fontWeight: 800 }}>Surprise me</Button>
              </Stack>
              <Typography component="h3" sx={{ mt: 2, fontSize: { xs: "1.45rem", sm: "1.8rem" }, lineHeight: 1.2, fontWeight: 900, letterSpacing: "-.035em" }}>
                {activeQuestion.title}
              </Typography>
              <Typography sx={{ mt: 1.5, fontSize: { xs: "1.02rem", sm: "1.1rem" }, lineHeight: 1.75, color: "text.secondary" }}>
                {activeQuestion.prompt}
              </Typography>

              <Box sx={{ mt: "auto", pt: 2.5 }}>
                <Typography variant="overline" sx={{ color: "text.secondary", fontWeight: 850, letterSpacing: ".1em" }}>PROMPT SUPPORT</Typography>
                <Grid container spacing={1} sx={{ mt: 0.25 }}>
                  {activeQuestion.hints.map((hint, index) => {
                    const checked = checkedTips.includes(index);
                    return (
                      <Grid item xs={12} key={hint}>
                        <Button
                          onClick={() => toggleTip(index)}
                          aria-pressed={checked}
                          color="inherit"
                          startIcon={<CheckCircleRoundedIcon color={checked ? "success" : "disabled"} />}
                          sx={{ width: "100%", justifyContent: "flex-start", px: 1.25, py: 0.8, textAlign: "left", whiteSpace: "normal", borderRadius: 2, color: checked ? "text.primary" : "text.secondary", bgcolor: checked ? "action.hover" : "transparent" }}
                        >
                          {hint}
                        </Button>
                      </Grid>
                    );
                  })}
                </Grid>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper elevation={0} sx={{ p: { xs: 2.5, sm: 3 }, border: 1, borderColor: "divider", borderRadius: 4, bgcolor: "background.paper" }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Box sx={{ display: "grid", placeItems: "center", width: 42, height: 42, borderRadius: 2.5, bgcolor: "action.hover", color: "secondary.main" }}><TipsAndUpdatesRoundedIcon /></Box>
                <Box>
                  <Typography sx={{ fontWeight: 900, fontSize: "1.08rem" }}>Shape your answer</Typography>
                  <Typography variant="body2" color="text.secondary">Draft notes, then say them out loud.</Typography>
                </Box>
              </Stack>

              <TextField
                fullWidth
                multiline
                minRows={7}
                maxRows={14}
                value={notes}
                onChange={(event) => setNotesByQuestion((current) => ({ ...current, [activeQuestion.id]: event.target.value }))}
                placeholder={activeTrackId === "behavioral" ? "Situation → task → action → result…" : "How would you approach this? Capture your assumptions, steps, and trade-offs…"}
                inputProps={{ "aria-label": "Draft your interview answer" }}
                sx={{ mt: 2.25, "& .MuiOutlinedInput-root": { borderRadius: 2.5, alignItems: "flex-start" }, "& textarea": { lineHeight: 1.65 } }}
              />

              <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1} sx={{ mt: 1 }}>
                <Typography variant="caption" color="text.secondary">{wordCount} words</Typography>
                <Typography variant="caption" color="text.secondary">Practice target · 70 words</Typography>
              </Stack>
              <LinearProgress variant="determinate" value={answerProgress} sx={{ mt: 0.75, height: 6, borderRadius: 5 }} />

              <Paper variant="outlined" sx={{ mt: 2.25, p: 1.75, borderRadius: 2.5, bgcolor: "action.hover" }}>
                <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 850, letterSpacing: ".08em" }}>SESSION CHECK-IN</Typography>
                <Stack direction="row" justifyContent="space-between" spacing={1} sx={{ mt: 0.6 }}>
                  <Typography variant="body2">Tips reviewed</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 850 }}>{checkedTips.length} / {activeQuestion.hints.length}</Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, lineHeight: 1.55 }}>
                  {isCompleted ? "Nice work. Revisit your notes or move on to another prompt." : "Use the hints as a checklist, not a script."}
                </Typography>
              </Paper>

              <Button
                onClick={markComplete}
                fullWidth
                disabled={notes.trim().length < 10 || isCompleted}
                variant="contained"
                startIcon={<CheckCircleRoundedIcon />}
                sx={{ mt: 2, minHeight: 46, borderRadius: 2.5, fontWeight: 850 }}
              >
                {isCompleted ? "Practice complete" : "Finish this practice"}
              </Button>
              {!isCompleted && notes.trim().length < 10 && (
                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.8, textAlign: "center" }}>
                  Add a few notes first to mark this prompt complete.
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={1.5} sx={{ mt: 2.5 }}>
          {[
            { icon: <RecordVoiceOverRoundedIcon />, title: "Think out loud", text: "Make your assumptions and reasoning easy to follow." },
            { icon: <GroupsRoundedIcon />, title: "Stay conversational", text: "Pause, clarify, and invite useful discussion." },
            { icon: <CheckCircleRoundedIcon />, title: "Close with a check", text: "Summarize the outcome and name a next step." },
          ].map((item) => (
            <Grid item xs={12} sm={4} key={item.title}>
              <Paper elevation={0} sx={{ display: "flex", alignItems: "flex-start", gap: 1.25, height: "100%", p: 2, border: 1, borderColor: "divider", borderRadius: 3, bgcolor: "background.paper" }}>
                <Box sx={{ color: "primary.main", mt: 0.2 }}>{item.icon}</Box>
                <Box><Typography sx={{ fontWeight: 850 }}>{item.title}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 0.35, lineHeight: 1.55 }}>{item.text}</Typography></Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Paper elevation={0} sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "flex-start", sm: "center" }, justifyContent: "space-between", gap: 2, mt: 3, p: { xs: 2.5, sm: 3 }, border: 1, borderColor: "divider", borderRadius: 3.5, bgcolor: "action.hover" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ display: "grid", placeItems: "center", flexShrink: 0, width: 46, height: 46, borderRadius: 2.5, color: "secondary.main", bgcolor: "background.paper" }}><GroupsRoundedIcon /></Box>
            <Box>
              <Typography sx={{ fontWeight: 900 }}>Ready to simulate the full interview?</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3 }}>Choose a mock format and explore assessment snapshots.</Typography>
            </Box>
          </Stack>
          <Button component={RouterLink} to="/interview/assessment" endIcon={<ArrowForwardRoundedIcon />} sx={{ minHeight: 42, flexShrink: 0, fontWeight: 850 }}>
            Explore assessments
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default InterviewOnline;
