import { createTheme } from "@mui/material/styles";

const sharedTypography = {
  fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  h5: { fontWeight: 650 },
  button: { textTransform: "none", fontWeight: 650 },
};

const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#4d55c7", contrastText: "#ffffff" },
    secondary: { main: "#b23c72" },
    background: { default: "#f6f8fc", paper: "#ffffff" },
    text: { primary: "#192238", secondary: "#626d82" },
    divider: "#e2e7f0",
  },
  typography: sharedTypography,
  shape: { borderRadius: 10 },
});

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#a6a8ff", contrastText: "#15172d" },
    secondary: { main: "#f29ac0" },
    background: { default: "#0d1320", paper: "#151e2d" },
    text: { primary: "#edf2fb", secondary: "#a8b4c7" },
    divider: "#2b374a",
    action: {
      hover: "rgba(180, 190, 255, 0.08)",
      selected: "rgba(180, 190, 255, 0.16)",
    },
  },
  typography: sharedTypography,
  shape: { borderRadius: 10 },
});

export { lightTheme, darkTheme };
