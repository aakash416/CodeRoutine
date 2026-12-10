import React from "react";
import {
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import ScienceRoundedIcon from "@mui/icons-material/ScienceRounded";
import { useTheme } from "@mui/material/styles";

const Test = ({
  sampleCases = [],
  customCases = [],
  activeCase,
  activeInput,
  activeExpected,
  results = {},
  onSelectCase,
  onChangeInput,
  onChangeExpected,
  onAddCase,
  onRun,
  isRunning,
  onResetWorkspace,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const colors = isDark
    ? {
        panel: "#111c2e",
        toolbar: "#17253a",
        text: "#e8edf6",
        muted: "#91a0b5",
        subtle: "#71829b",
        border: "rgba(255,255,255,.1)",
        input: "#0c1524",
        inputBorder: "rgba(255,255,255,.14)",
        inputHover: "rgba(255,255,255,.28)",
        inactiveChip: "#9eacc1",
        activeChip: "#315d9e",
        outputText: "#d5deed",
        passedText: "#83ddb0",
        errorBg: "rgba(255,90,110,.1)",
        errorText: "#ff9aa9",
      }
    : {
        panel: "#f8fafc",
        toolbar: "#edf2f8",
        text: "#24364e",
        muted: "#59677d",
        subtle: "#738198",
        border: "rgba(25,42,70,.14)",
        input: "#ffffff",
        inputBorder: "rgba(25,42,70,.18)",
        inputHover: "rgba(25,42,70,.34)",
        inactiveChip: "#59677d",
        activeChip: theme.palette.primary.contrastText,
        outputText: theme.palette.text.primary,
        passedText: theme.palette.success.dark,
        errorBg: theme.palette.error.light,
        errorText: theme.palette.error.dark,
      };
  const allCases = [
    ...sampleCases,
    ...customCases.map((testCase, index) => ({
      ...testCase,
      label: testCase.label || "Custom " + (index + 1),
      isCustom: true,
    })),
  ];
  const result = activeCase ? results[activeCase.id] : null;

  return (
    <Box
      component="section"
      aria-label="Test cases and results"
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
        bgcolor: colors.panel,
        color: colors.text,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={1}
        sx={{
          px: { xs: 1.5, sm: 2 },
          py: 1.2,
          borderBottom: "1px solid " + colors.border,
          bgcolor: colors.toolbar,
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <ScienceRoundedIcon sx={{ color: theme.palette.primary.main, fontSize: 19 }} />
          <Typography variant="body2" sx={{ fontWeight: 750 }}>
            Test cases
          </Typography>
          <Chip
            label={allCases.length}
            size="small"
            sx={{
              height: 22,
              minWidth: 25,
              color: colors.muted,
              bgcolor: isDark ? "rgba(255,255,255,.08)" : "action.hover",
              fontSize: ".7rem",
            }}
          />
        </Stack>
        <Stack direction="row" spacing={0.5}>
          <Button
            size="small"
            startIcon={<AddRoundedIcon />}
            onClick={onAddCase}
            sx={{ color: colors.muted, textTransform: "none" }}
          >
            Add case
          </Button>
          <Tooltip title="Reset custom cases and results">
            <IconButton
              size="small"
              aria-label="Reset custom cases and results"
              onClick={onResetWorkspace}
              sx={{ color: colors.subtle }}
            >
              <CloseRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>

      <Stack
        direction="row"
        spacing={1}
        useFlexGap
        flexWrap="wrap"
        sx={{ px: 2, py: 1.25, borderBottom: "1px solid " + colors.border }}
      >
        {allCases.map((testCase) => (
          <Chip
            key={testCase.id}
            label={testCase.label}
            clickable
            onClick={() => onSelectCase(testCase.id)}
            variant={activeCase?.id === testCase.id ? "filled" : "outlined"}
            sx={{
              color: activeCase?.id === testCase.id ? theme.palette.primary.contrastText : colors.inactiveChip,
              bgcolor:
                activeCase?.id === testCase.id ? theme.palette.primary.main : "transparent",
              borderColor: colors.border,
              "&:hover": { bgcolor: isDark ? "rgba(79,132,222,.22)" : "action.hover" },
            }}
          />
        ))}
      </Stack>

      {!activeCase ? (
        <Box
          sx={{
            flex: 1,
            display: "grid",
            placeItems: "center",
            p: 3,
            textAlign: "center",
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 700 }}>No test cases yet</Typography>
            <Typography variant="body2" sx={{ mt: 0.5, color: colors.muted }}>
              Add a custom case or use the problem examples.
            </Typography>
            <Button
              onClick={onAddCase}
              startIcon={<AddRoundedIcon />}
              sx={{ mt: 1.5, color: theme.palette.primary.main, textTransform: "none" }}
            >
              Add a test case
            </Button>
          </Box>
        </Box>
      ) : (
        <Box sx={{ p: { xs: 1.5, sm: 2 }, overflow: "auto", minHeight: 0 }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={1.5}
            alignItems="stretch"
          >
            <TextField
              label="Input"
              value={activeInput}
              onChange={(event) => onChangeInput(event.target.value)}
              fullWidth
              multiline
              minRows={3}
              maxRows={8}
              placeholder="Enter input for this test case"
              InputProps={{
                sx: {
                  color: colors.text,
                  bgcolor: colors.input,
                  alignItems: "flex-start",
                  fontFamily:
                    "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                  fontSize: ".85rem",
                  "& fieldset": { borderColor: colors.border },
                  "&:hover fieldset": { borderColor: colors.inputHover },
                },
              }}
              InputLabelProps={{ sx: { color: colors.muted } }}
            />
            <TextField
              label={activeCase.isCustom ? "Expected output (optional)" : "Expected output"}
              value={activeExpected}
              onChange={(event) => onChangeExpected(event.target.value)}
              fullWidth
              multiline
              minRows={3}
              maxRows={8}
              InputProps={{
                readOnly: !activeCase.isCustom,
                sx: {
                  color: colors.text,
                  bgcolor: colors.input,
                  alignItems: "flex-start",
                  fontFamily:
                    "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                  fontSize: ".85rem",
                  "& fieldset": { borderColor: colors.border },
                },
              }}
              InputLabelProps={{ sx: { color: colors.muted } }}
            />
          </Stack>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "stretch", sm: "center" }}
            justifyContent="space-between"
            spacing={1.25}
            sx={{ mt: 1.5 }}
          >
            <Typography variant="caption" sx={{ color: colors.subtle, lineHeight: 1.5 }}>
              {activeCase.isCustom
                ? "Custom cases stay in this browser session."
                : "Sample cases come from the problem statement."}
            </Typography>
            <Button
              onClick={onRun}
              disabled={isRunning}
              variant="contained"
              startIcon={<PlayArrowRoundedIcon />}
              sx={{
                alignSelf: { xs: "stretch", sm: "center" },
                bgcolor: "primary.main",
                fontWeight: 750,
                textTransform: "none",
                "&:hover": { bgcolor: "primary.dark" },
              }}
            >
              {isRunning ? "Running…" : "Run this case"}
            </Button>
          </Stack>

          <Divider sx={{ my: 2, borderColor: colors.border }} />

          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 750 }}>
              Result
            </Typography>
            {result?.status === "passed" && (
              <Chip
                icon={<CheckCircleRoundedIcon />}
                label="Passed"
                size="small"
                color="success"
                sx={{ height: 23, fontWeight: 700 }}
              />
            )}
            {result?.status === "failed" && (
              <Chip
                label="Output differs"
                size="small"
                color="error"
                sx={{ height: 23, fontWeight: 700 }}
              />
            )}
            {result?.status === "error" && (
              <Chip
                label="Runtime error"
                size="small"
                color="error"
                sx={{ height: 23, fontWeight: 700 }}
              />
            )}
            {result?.status === "executed" && (
              <Chip
                label="Executed"
                size="small"
                color="info"
                sx={{ height: 23, fontWeight: 700 }}
              />
            )}
            {result?.status === "running" && (
              <Chip
                label="Running"
                size="small"
                sx={{ height: 23, color: theme.palette.primary.contrastText, bgcolor: "primary.main" }}
              />
            )}
          </Stack>

          {result?.status === "running" ? (
            <Typography variant="body2" sx={{ color: colors.muted }}>
              Running in the browser sandbox…
            </Typography>
          ) : result?.error ? (
            <Paper
              elevation={0}
              role="alert"
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: colors.errorBg,
                color: colors.errorText,
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: ".82rem",
              }}
            >
              {result.error}
            </Paper>
          ) : result?.output !== undefined ? (
            <Paper
              elevation={0}
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: colors.input,
                color: result.status === "passed" ? colors.passedText : colors.outputText,
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: ".84rem",
              }}
            >
              {result.output || "(No output)"}
            </Paper>
          ) : (
            <Typography variant="body2" sx={{ color: colors.subtle }}>
              Run the selected case to see the output here.
            </Typography>
          )}

          {result?.status === "failed" && (
            <Typography variant="caption" sx={{ display: "block", mt: 1, color: colors.muted }}>
              Expected: {result.expected || "(empty)"}
            </Typography>
          )}
          {result?.duration !== undefined && (
            <Typography variant="caption" sx={{ display: "block", mt: 1, color: colors.subtle }}>
              Finished in {result.duration} ms
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};

export default Test;
