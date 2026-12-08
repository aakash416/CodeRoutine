import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Box } from "@mui/material";
import NavBar from "./Component/AppBar/NavBar";
import { Store } from "./Context/ContextStore";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "react-quill/dist/quill.snow.css";
import TimeAgo from "javascript-time-ago";
import en from "javascript-time-ago/locale/en";
import ru from "javascript-time-ago/locale/ru";
import { GoogleOAuthProvider } from "@react-oauth/google";
import CopyRight from "./Component/CopyRight/CopyRight";
import AppRoutes from "./routes/AppRoutes";
import ScrollToTop from "./Component/ScrollToTop";
import ScrollToTopButton from "./Component/ScrollToTopButton";
import { useThemeContext } from "./Config/ThemeContext";

TimeAgo.addDefaultLocale(en);
TimeAgo.addLocale(ru);

const ThemedAppContent = () => {
  const { themeMode } = useThemeContext();

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <NavBar />
      <ToastContainer position="top-right" theme={themeMode} />
      <ScrollToTop />
      <ScrollToTopButton />
      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <AppRoutes />
      </Box>
      <CopyRight />
    </Box>
  );
};

const App = () => (
  <GoogleOAuthProvider clientId={import.meta.env.VITE_Client_ID}>
    <Store>
      <BrowserRouter>
        <ThemedAppContent />
      </BrowserRouter>
    </Store>
  </GoogleOAuthProvider>
);

export default App;
