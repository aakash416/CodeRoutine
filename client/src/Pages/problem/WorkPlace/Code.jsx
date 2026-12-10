import React, { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import {
  Box,
  Button,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import TextDecreaseRoundedIcon from "@mui/icons-material/TextDecreaseRounded";
import TextIncreaseRoundedIcon from "@mui/icons-material/TextIncreaseRounded";
import { vscodeDark } from "@uiw/codemirror-theme-vscode";
import { useTheme } from "@mui/material/styles";

const Code = ({
  code,
  onCodeChange,
  onRun,
  isRunning,
  fontSize,
  onFontSizeChange,
  onResetCode,
  problem,
}) => {
  const [copied, setCopied] = useState(false);
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const colors = isDark
    ? {
        surface: "#101a2b",
        toolbar: "#17253a",
        text: "#e8edf6",
        muted: "#a8b5c9",
        subtle: "#71829b",
        accent: "#8fb4ff",
        chipText: "#c8d8f4",
        chipBg: "rgba(122,162,247,.13)",
        border: "rgba(255,255,255,.08)",
        controlBorder: "rgba(255,255,255,.18)",
      }
    : {
        surface: "#f8fafc",
        toolbar: "#edf2f8",
        text: "#24364e",
        muted: "#59677d",
        subtle: "#738198",
        accent: "#2456d7",
        chipText: "#42516a",
        chipBg: "#e7eef9",
        border: "rgba(25,42,70,.12)",
        controlBorder: "rgba(25,42,70,.2)",
      };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Box
      component="section"
      aria-label="JavaScript code editor"
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
        bgcolor: colors.surface,
        color: colors.text,
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "stretch", sm: "center" }}
        justifyContent="space-between"
        spacing={{ xs: 1, sm: 1.5 }}
        sx={{
          px: { xs: 1.25, sm: 1.75 },
          py: 1,
          minHeight: { sm: 54 },
          bgcolor: colors.toolbar,
          borderBottom: "1px solid " + colors.border,
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <CodeRoundedIcon sx={{ color: colors.accent, fontSize: 19 }} />
          <Typography variant="body2" sx={{ fontWeight: 750 }}>
            Solution
          </Typography>
          <Chip
            size="small"
            label="JavaScript"
            sx={{
              height: 23,
              color: colors.chipText,
              bgcolor: colors.chipBg,
              border: "1px solid " + colors.controlBorder,
              fontSize: ".7rem",
            }}
          />
        </Stack>

        <Stack
          direction="row"
          spacing={0.5}
          alignItems="center"
          justifyContent="flex-end"
        >
          <Tooltip title="Decrease editor text size">
            <span>
              <IconButton
                size="small"
                aria-label="Decrease editor text size"
                disabled={fontSize <= 12}
                onClick={() => onFontSizeChange((size) => Math.max(12, size - 1))}
                sx={{ color: colors.muted }}
              >
                <TextDecreaseRoundedIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="Increase editor text size">
            <span>
              <IconButton
                size="small"
                aria-label="Increase editor text size"
                disabled={fontSize >= 20}
                onClick={() => onFontSizeChange((size) => Math.min(20, size + 1))}
                sx={{ color: colors.muted }}
              >
                <TextIncreaseRoundedIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title={copied ? "Copied" : "Copy code"}>
            <IconButton
              size="small"
              aria-label="Copy code"
              onClick={handleCopy}
              sx={{ color: copied ? "success.main" : colors.muted }}
            >
              <ContentCopyRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Button
            size="small"
            variant="outlined"
            startIcon={<RestartAltRoundedIcon />}
            onClick={onResetCode}
            sx={{
              minHeight: 34,
              px: 1,
              color: colors.chipText,
              borderColor: colors.controlBorder,
              textTransform: "none",
              "&:hover": { borderColor: isDark ? "rgba(255,255,255,.45)" : "primary.main" },
            }}
          >
            Reset
          </Button>
          <Button
            size="small"
            variant="contained"
            startIcon={<PlayArrowRoundedIcon />}
            onClick={onRun}
            disabled={isRunning || !code?.trim()}
            sx={{
              minHeight: 34,
              px: 1.5,
              bgcolor: "primary.main",
              color: "primary.contrastText",
              fontWeight: 750,
              textTransform: "none",
              "&:hover": { bgcolor: "primary.dark" },
            }}
          >
            {isRunning ? "Running…" : "Run"}
          </Button>
        </Stack>
      </Stack>

      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          overflow: "auto",
          "& .cm-editor": {
            height: "100%",
            minHeight: "100%",
            fontSize: fontSize + "px",
          },
          "& .cm-scroller": {
            overflow: "auto",
            fontFamily:
              "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          },
          "& .cm-gutters": {
            borderRight: "1px solid " + colors.border,
          },
        }}
      >
        <CodeMirror
          value={code}
          height="100%"
          theme={isDark ? vscodeDark : "light"}
          extensions={[javascript()]}
          onChange={onCodeChange}
          basicSetup={{
            lineNumbers: true,
            foldGutter: true,
            highlightActiveLine: true,
            autocompletion: true,
          }}
          aria-label={problem?.title ? "Code for " + problem.title : "Solution code"}
        />
      </Box>

      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={1}
        sx={{
          px: 1.75,
          py: 0.8,
          borderTop: "1px solid " + colors.border,
          bgcolor: colors.toolbar,
        }}
      >
        <Typography variant="caption" sx={{ color: colors.muted }}>
          Run checks the selected sample in an isolated browser sandbox.
        </Typography>
        <Typography variant="caption" sx={{ color: colors.subtle, flexShrink: 0 }}>
          {code.length} chars
        </Typography>
      </Stack>
    </Box>
  );
};

export default Code;
