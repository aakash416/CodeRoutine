import React from "react";
import Split from "react-split";
import { Box, Tabs, Tab } from "@mui/material";
import Code from "./Code";
import Test from "./Test/Test";

const WorkPlace = ({
  problem,
  code,
  onCodeChange,
  onRun,
  isRunning,
  sampleCases,
  customCases,
  activeCase,
  activeInput,
  activeExpected,
  caseInputs,
  caseOutputs,
  results,
  onSelectCase,
  onChangeInput,
  onChangeExpected,
  onAddCase,
  onResetWorkspace,
  fontSize,
  onFontSizeChange,
  onResetCode,
  mobilePane,
}) => {
  const editorProps = {
    code,
    onCodeChange,
    onRun,
    isRunning,
    fontSize,
    onFontSizeChange,
    onResetCode,
    problem,
  };
  const testProps = {
    sampleCases,
    customCases,
    activeCase,
    activeInput,
    activeExpected,
    caseInputs,
    caseOutputs,
    results,
    onSelectCase,
    onChangeInput,
    onChangeExpected,
    onAddCase,
    onRun,
    isRunning,
    onResetWorkspace,
  };

  if (mobilePane === "code") {
    return <Code {...editorProps} />;
  }

  if (mobilePane === "tests") {
    return <Test {...testProps} />;
  }

  return (
    <Split
      className="problem-workplace-split"
      direction="vertical"
      sizes={[64, 36]}
      minSize={[220, 160]}
      gutterSize={7}
      snapOffset={0}
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
      }}
    >
      <Box sx={{ minHeight: 0, overflow: "hidden" }}>
        <Code {...editorProps} />
      </Box>
      <Box sx={{ minHeight: 0, overflow: "hidden" }}>
        <Test {...testProps} />
      </Box>
    </Split>
  );
};

export default WorkPlace;
