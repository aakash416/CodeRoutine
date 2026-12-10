import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Stack,
  Tab,
  Tabs,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import ScienceRoundedIcon from "@mui/icons-material/ScienceRounded";
import Split from "react-split";
import { Link as RouterLink, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Description from "./Description/Description";
import WorkPlace from "./WorkPlace/WorkPlace";
import { fetchProblemById } from "../../features/problems/problemActions";
import { runJavaScriptSandbox } from "./WorkPlace/runJavaScriptSandbox";

const DEFAULT_STARTER =
  "// The input is provided as raw text. Return a value or use console.log().\n" +
  "function solve(input) {\n" +
  "  // Write your solution here\n" +
  "  return input;\n" +
  "}";

const looksLikeJavaScript = (source) =>
  !/^\s*#include\b/m.test(source) &&
  !/^\s*def\s+\w+\s*\(/m.test(source) &&
  !/^\s*using\s+namespace\s+std/m.test(source) &&
  !/\bcout\s*<</.test(source);

const normalizeOutput = (value) =>
  String(value ?? "")
    .replace(/\r/g, "")
    .trim();

const Problem = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("lg"));
  const { loading, error, problems } = useSelector((state) => state.problems);
  const problem = problems?.find((item) => item?._id === id);

  const [mobilePane, setMobilePane] = useState("description");
  const [code, setCode] = useState(DEFAULT_STARTER);
  const [customCases, setCustomCases] = useState([]);
  const [caseInputs, setCaseInputs] = useState({});
  const [caseOutputs, setCaseOutputs] = useState({});
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const [results, setResults] = useState({});
  const [isRunning, setIsRunning] = useState(false);
  const [fontSize, setFontSize] = useState(14);

  const runTokenRef = useRef(0);

  useEffect(() => () => {
    runTokenRef.current += 1;
  }, []);

  useEffect(() => {
    runTokenRef.current += 1;
    setIsRunning(false);
    dispatch(fetchProblemById(id));
  }, [dispatch, id]);

  useEffect(() => {
    document.title = problem?.title
      ? "CodeRoutine | " + problem.title
      : "CodeRoutine | Problem workspace";
  }, [problem?.title]);

  const starterCode = useMemo(() => {
    const template = String(problem?.codeTemplate ?? "").trim();
    return template && looksLikeJavaScript(template) ? template : DEFAULT_STARTER;
  }, [problem?._id, problem?.codeTemplate]);

  useEffect(() => {
    if (!problem?._id) return;
    runTokenRef.current += 1;
    setIsRunning(false);
    setCode(starterCode);
    setCustomCases([]);
    setCaseInputs({});
    setCaseOutputs({});
    setResults({});
    setSelectedCaseId(null);
    setMobilePane("description");
  }, [problem?._id, starterCode]);

  const sampleCases = useMemo(() => {
    const cases = Array.isArray(problem?.sampleTestCases)
      ? problem.sampleTestCases
      : Array.isArray(problem?.examples)
        ? problem.examples
        : [];

    return cases.map((testCase, index) => ({
      ...testCase,
      id: "sample-" + index,
      label: "Case " + (index + 1),
      isCustom: false,
    }));
  }, [problem?._id, problem?.sampleTestCases, problem?.examples]);

  const allCases = useMemo(
    () => [...sampleCases, ...customCases],
    [sampleCases, customCases]
  );
  const activeCase =
    allCases.find((testCase) => testCase.id === selectedCaseId) ??
    allCases[0] ??
    null;
  const activeInput = activeCase
    ? caseInputs[activeCase.id] ?? activeCase.input ?? ""
    : "";
  const activeExpected = activeCase
    ? caseOutputs[activeCase.id] ?? activeCase.output ?? ""
    : "";

  const handleAddCase = () => {
    const newCase = {
      id: "custom-" + Date.now(),
      label: "Custom " + (customCases.length + 1),
      input: "",
      output: "",
      isCustom: true,
    };
    setCustomCases((current) => [...current, newCase]);
    setSelectedCaseId(newCase.id);
    setMobilePane("tests");
  };

  const handleRun = async () => {
    if (!activeCase || isRunning) return;
    const runToken = runTokenRef.current + 1;
    runTokenRef.current = runToken;
    setIsRunning(true);
    setResults((current) => ({
      ...current,
      [activeCase.id]: { status: "running" },
    }));

    const startedAt = performance.now();
    try {
      const execution = await runJavaScriptSandbox(code, activeInput);
      if (runTokenRef.current !== runToken) return;
      const expected = String(activeExpected ?? "");
      const hasExpected = expected.trim().length > 0;
      const passed =
        !execution.error &&
        hasExpected &&
        normalizeOutput(execution.output) === normalizeOutput(expected);

      setResults((current) => ({
        ...current,
        [activeCase.id]: {
          status: execution.error
            ? "error"
            : hasExpected
              ? passed
                ? "passed"
                : "failed"
              : "executed",
          output: execution.output,
          error: execution.error,
          expected,
          duration: Math.round(performance.now() - startedAt),
        },
      }));
      if (!isDesktop) setMobilePane("tests");
    } catch (runError) {
      if (runTokenRef.current !== runToken) return;
      setResults((current) => ({
        ...current,
        [activeCase.id]: {
          status: "error",
          error: runError?.message || "Could not run this code.",
          duration: Math.round(performance.now() - startedAt),
        },
      }));
      if (!isDesktop) setMobilePane("tests");
    } finally {
      if (runTokenRef.current === runToken) setIsRunning(false);
    }
  };

  const handleResetCode = () => {
    runTokenRef.current += 1;
    setIsRunning(false);
    setCode(starterCode);
    setResults({});
  };

  const handleResetWorkspace = () => {
    runTokenRef.current += 1;
    setIsRunning(false);
    setCustomCases([]);
    setCaseInputs({});
    setCaseOutputs({});
    setResults({});
    setSelectedCaseId(null);
  };

  const updateCaseInput = (value) => {
    if (!activeCase) return;
    setCaseInputs((current) => ({ ...current, [activeCase.id]: value }));
  };

  const updateCaseOutput = (value) => {
    if (!activeCase?.isCustom) return;
    setCaseOutputs((current) => ({ ...current, [activeCase.id]: value }));
  };

  const workspaceProps = {
    problem,
    code,
    onCodeChange: setCode,
    onRun: handleRun,
    isRunning,
    sampleCases,
    customCases,
    activeCase,
    activeInput,
    activeExpected,
    caseInputs,
    caseOutputs,
    results,
    onSelectCase: (caseId) => setSelectedCaseId(caseId),
    onChangeInput: updateCaseInput,
    onChangeExpected: updateCaseOutput,
    onAddCase: handleAddCase,
    onResetWorkspace: handleResetWorkspace,
    fontSize,
    onFontSizeChange: setFontSize,
    onResetCode: handleResetCode,
  };

  if (error && !problem) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Typography component="h1" variant="h5" sx={{ fontWeight: 800 }}>
          We couldn’t load this problem
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          {typeof error === "string" ? error : error?.message}
        </Typography>
        <Button
          onClick={() => dispatch(fetchProblemById(id))}
          variant="contained"
          sx={{ mt: 3 }}
        >
          Try again
        </Button>
      </Container>
    );
  }

  return (
    <Box
      component="main"
      sx={{
        minHeight: "calc(100vh - 64px)",
        bgcolor: "background.default",
        pb: { xs: 3, lg: 2 },
      }}
    >
      <Container maxWidth="xl" sx={{ pt: { xs: 1.5, md: 2.5 } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "stretch", sm: "center" }}
          justifyContent="space-between"
          spacing={1.5}
          sx={{ mb: { xs: 1.5, md: 2 } }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 0.5, sm: 1.5 }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            sx={{ minWidth: 0 }}
          >
            <Button
              component={RouterLink}
              to="/problems"
              startIcon={<ArrowBackRoundedIcon />}
              sx={{
                alignSelf: "flex-start",
                px: 0,
                minWidth: "auto",
                color: "text.secondary",
                "&:hover": { bgcolor: "transparent", color: "primary.main" },
              }}
            >
              Problems
            </Button>
            <Typography
              aria-hidden="true"
              sx={{ display: { xs: "none", sm: "block" }, color: "text.disabled" }}
            >
              /
            </Typography>
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="overline"
                sx={{
                  display: { xs: "none", sm: "block" },
                  color: "text.secondary",
                  lineHeight: 1.2,
                  fontWeight: 800,
                  letterSpacing: ".12em",
                }}
              >
                PROBLEM WORKSPACE
              </Typography>
              <Typography
                component="h1"
                noWrap
                sx={{
                  maxWidth: { xs: "calc(100vw - 40px)", sm: 560, lg: 760 },
                  fontSize: { xs: "1.3rem", sm: "1.55rem" },
                  fontWeight: 800,
                  lineHeight: 1.25,
                  letterSpacing: "-.025em",
                  color: "text.primary",
                }}
              >
                {problem?.title || (loading ? "Loading problem…" : "Problem")}
              </Typography>
            </Box>
          </Stack>
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            flexWrap="wrap"
            alignItems="center"
          >
            {problem?.difficulty && (
              <Chip
                label={problem.difficulty}
                size="small"
                sx={{
                  fontWeight: 750,
                  color:
                    problem.difficulty === "Easy"
                      ? "success.contrastText"
                      : problem.difficulty === "Hard"
                        ? "error.contrastText"
                        : "warning.contrastText",
                  bgcolor:
                    problem.difficulty === "Easy"
                      ? "success.main"
                      : problem.difficulty === "Hard"
                        ? "error.main"
                        : "warning.main",
                }}
              />
            )}
            {!!problem?.tags?.length &&
              problem.tags.slice(0, 3).map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: "divider",
                    color: "text.secondary",
                    bgcolor: "background.paper",
                  }}
                />
              ))}
          </Stack>
        </Stack>

        {problem?.codeTemplate && !looksLikeJavaScript(problem.codeTemplate) && (
          <Box
            role="status"
            sx={{
              mb: 1.5,
              px: 1.5,
              py: 1,
              borderRadius: 2,
              bgcolor: "warning.light",
              color: "warning.contrastText",
              fontSize: ".82rem",
            }}
          >
            This workspace runs JavaScript in a browser sandbox. A JavaScript
            starter is loaded because this problem’s saved template uses a
            different language.
          </Box>
        )}

        {!isDesktop && (
          <Tabs
            value={mobilePane}
            onChange={(_, value) => setMobilePane(value)}
            variant="fullWidth"
            aria-label="Problem workspace sections"
            sx={{
              mb: 1.5,
              minHeight: 46,
              bgcolor: "background.paper",
              border: 1,
              borderColor: "divider",
              borderRadius: 2.5,
              "& .MuiTab-root": {
                minHeight: 46,
                px: 1,
                textTransform: "none",
                fontWeight: 700,
                fontSize: ".86rem",
              },
            }}
          >
            <Tab
              value="description"
              label="Problem"
              icon={<DescriptionRoundedIcon fontSize="small" />}
              iconPosition="start"
            />
            <Tab
              value="code"
              label="Code"
              icon={<CodeRoundedIcon fontSize="small" />}
              iconPosition="start"
            />
            <Tab
              value="tests"
              label="Test cases"
              icon={<ScienceRoundedIcon fontSize="small" />}
              iconPosition="start"
            />
          </Tabs>
        )}

        <Box
          sx={{
            height: { xs: "calc(100dvh - 235px)", lg: "calc(100dvh - 156px)" },
            minHeight: { xs: 530, lg: 540 },
            maxHeight: { xs: "none", lg: 980 },
            overflow: "hidden",
          }}
        >
          {isDesktop ? (
            <Split
              className="problem-root-split"
              sizes={[43, 57]}
              minSize={[330, 410]}
              gutterSize={8}
              snapOffset={0}
              style={{ display: "flex", height: "100%", gap: 0 }}
            >
              <Box
                sx={{
                  minWidth: 0,
                  height: "100%",
                  overflow: "auto",
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 3,
                  bgcolor: "background.paper",
                  boxShadow: "0 8px 28px rgba(25,42,70,.05)",
                }}
              >
                <Description
                  isLoading={loading}
                  error={error}
                  problem={problem}
                />
              </Box>
              <Box
                sx={{
                  minWidth: 0,
                  height: "100%",
                  overflow: "hidden",
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 3,
                  bgcolor: "background.paper",
                  boxShadow: "0 8px 28px rgba(25,42,70,.08)",
                }}
              >
                <WorkPlace {...workspaceProps} mobilePane="desktop" />
              </Box>
            </Split>
          ) : (
            <Box
              sx={{
                height: "100%",
                overflow: "hidden",
                border: 1,
                borderColor: "divider",
                borderRadius: 3,
                bgcolor: "background.paper",
                boxShadow: "0 8px 28px rgba(25,42,70,.05)",
              }}
            >
              {mobilePane === "description" ? (
                <Description
                  isLoading={loading}
                  error={error}
                  problem={problem}
                />
              ) : (
                <WorkPlace {...workspaceProps} mobilePane={mobilePane} />
              )}
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default Problem;
