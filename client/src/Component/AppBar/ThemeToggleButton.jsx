import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import { Brightness4Rounded, Brightness7Rounded } from "@mui/icons-material";
import { useThemeContext } from "../../Config/ThemeContext";

const ThemeToggleButton = () => {
  const { themeMode, toggleTheme } = useThemeContext();
  const nextMode = themeMode === "light" ? "dark" : "light";

  return (
    <Tooltip title={"Switch to " + nextMode + " mode"}>
      <IconButton
        onClick={toggleTheme}
        color="inherit"
        aria-label={"Switch to " + nextMode + " mode"}
        aria-pressed={themeMode === "dark"}
        size="large"
      >
        {themeMode === "light" ? <Brightness4Rounded /> : <Brightness7Rounded />}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggleButton;
