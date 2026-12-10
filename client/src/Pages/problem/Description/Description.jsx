import React, { useMemo } from "react";
import {
  Box,
  Chip,
  Divider,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import MemoryRoundedIcon from "@mui/icons-material/MemoryRounded";

const formatConstraint = (constraint) =>
  String(constraint ?? "")
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-*•]\s*/, "").trim())
    .filter(Boolean);

const ExampleBlock = ({ testCase, index }) => (
  <Paper
    elevation={0}
    sx={{
      mt: 1.5,
      overflow: "hidden",
      border: 1, borderColor: "divider",
      borderRadius: 2.5,
      bgcolor: "background.paper",
    }}
  >
    <Box
      sx={{
        px: 1.75,
        py: 1,
        borderBottom: 1, borderColor: "divider",
        color: "text.secondary",
        fontSize: ".78rem",
        fontWeight: 750,
      }}
    >
      Example {index + 1}
    </Box>
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
        gap: 1.5,
        p: 1.75,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 700 }}>
          INPUT
        </Typography>
        <Box
          component="pre"
          sx={{
            m: 0,
            mt: 0.5,
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: ".82rem",
            color: "text.primary",
          }}
        >
          {testCase?.input || "—"}
        </Box>
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 700 }}>
          OUTPUT
        </Typography>
        <Box
          component="pre"
          sx={{
            m: 0,
            mt: 0.5,
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: ".82rem",
            color: "success.main",
          }}
        >
          {testCase?.output || "—"}
        </Box>
      </Box>
      {testCase?.explanation && (
        <Typography
          variant="body2"
          sx={{
            gridColumn: "1 / -1",
            color: "text.secondary",
            lineHeight: 1.7,
            whiteSpace: "pre-line",
          }}
        >
          {testCase.explanation}
        </Typography>
      )}
    </Box>
  </Paper>
);

const Description = ({ isLoading, error, problem }) => {
  const examples = useMemo(() => {
    if (Array.isArray(problem?.sampleTestCases)) return problem.sampleTestCases;
    if (Array.isArray(problem?.examples)) return problem.examples;
    return [];
  }, [problem?.sampleTestCases, problem?.examples]);
  const constraints = useMemo(
    () => formatConstraint(problem?.constraints),
    [problem?.constraints]
  );

  if (isLoading && !problem) {
    return (
      <Box sx={{ p: { xs: 2.5, md: 3.5 } }}>
        <Skeleton variant="text" width="62%" height={38} />
        <Skeleton variant="text" width="34%" />
        <Skeleton variant="rounded" height={110} sx={{ mt: 3 }} />
        <Skeleton variant="text" width="48%" sx={{ mt: 3 }} />
        <Skeleton variant="rounded" height={150} sx={{ mt: 1 }} />
      </Box>
    );
  }

  if (error && !problem) {
    return (
      <Box role="alert" sx={{ p: 3, color: "error.main" }}>
        <Typography sx={{ fontWeight: 750 }}>Problem unavailable</Typography>
        <Typography variant="body2" sx={{ mt: 0.5 }}>
          {typeof error === "string" ? error : error?.message}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="article"
      aria-labelledby="problem-statement-title"
      sx={{
        p: { xs: 2.25, sm: 3, lg: 3.5 },
        color: "text.primary",
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={1}
        sx={{ mb: 1.5 }}
      >
        <Typography
          variant="overline"
          sx={{ color: "text.secondary", fontWeight: 800, letterSpacing: ".13em" }}
        >
          PROBLEM STATEMENT
        </Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          {problem?.timeLimit && (
            <Chip
              size="small"
              icon={<AccessTimeRoundedIcon />}
              label={problem.timeLimit + " ms"}
              variant="outlined"
              sx={{
                color: "text.secondary",
                borderColor: "divider",
                "& .MuiChip-icon": { color: "text.secondary" },
              }}
            />
          )}
          {problem?.memoryLimit && (
            <Chip
              size="small"
              icon={<MemoryRoundedIcon />}
              label={problem.memoryLimit + " MB"}
              variant="outlined"
              sx={{
                color: "text.secondary",
                borderColor: "divider",
                "& .MuiChip-icon": { color: "text.secondary" },
              }}
            />
          )}
        </Stack>
      </Stack>

      <Typography
        id="problem-statement-title"
        component="h2"
        sx={{
          fontSize: { xs: "1.35rem", sm: "1.55rem" },
          fontWeight: 800,
          letterSpacing: "-.025em",
          lineHeight: 1.25,
        }}
      >
        {problem?.title || "Problem"}
      </Typography>

      <Typography
        component="div"
        sx={{
          mt: 2,
          color: "text.secondary",
          lineHeight: 1.8,
          fontSize: ".96rem",
          whiteSpace: "pre-line",
          overflowWrap: "anywhere",
        }}
      >
        {problem?.description || "No problem description is available yet."}
      </Typography>

      {(problem?.inputFormat || problem?.outputFormat) && (
        <Paper
          elevation={0}
          sx={{
            mt: 2.5,
            p: 2,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
            borderRadius: 2.5,
            bgcolor: "action.hover",
            border: 1, borderColor: "divider",
          }}
        >
          {problem?.inputFormat && (
            <Box>
              <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 800 }}>
                INPUT FORMAT
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.4, color: "text.secondary", lineHeight: 1.65 }}>
                {problem.inputFormat}
              </Typography>
            </Box>
          )}
          {problem?.outputFormat && (
            <Box>
              <Typography variant="caption" sx={{ color: "text.secondary", fontWeight: 800 }}>
                OUTPUT FORMAT
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.4, color: "text.secondary", lineHeight: 1.65 }}>
                {problem.outputFormat}
              </Typography>
            </Box>
          )}
        </Paper>
      )}

      <Box sx={{ mt: 3 }}>
        <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 800 }}>
          Examples
        </Typography>
        {examples.length ? (
          examples.map((testCase, index) => (
            <ExampleBlock
              key={testCase?._id || index}
              testCase={testCase}
              index={index}
            />
          ))
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            No sample examples have been added.
          </Typography>
        )}
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box>
        <Typography component="h3" variant="subtitle1" sx={{ fontWeight: 800 }}>
          Constraints
        </Typography>
        {constraints.length ? (
          <Box
            component="ul"
            sx={{
              mt: 1,
              mb: 0,
              pl: 2.5,
              color: "text.secondary",
              "& li": { mb: 0.7, lineHeight: 1.65 },
            }}
          >
            {constraints.map((constraint, index) => (
              <li key={index}>
                <Typography component="span" variant="body2">
                  {constraint}
                </Typography>
              </li>
            ))}
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            No constraints have been added.
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default Description;
