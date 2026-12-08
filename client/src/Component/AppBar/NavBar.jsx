import React from "react";
import { Link, useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import NotificationsIcon from "@mui/icons-material/Notifications";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { Badge } from "@mui/material";
import codeRoutineLogo from "../../assets/logo.png";
import { ContextStore } from "../../Context/ContextStore";
import { toast } from "react-toastify";
import getCuteAvatar from "../../Config/getCuteAvatar";
import {
  pages,
  storeSubmenuItems,
  interviewSubmenuItems,
  settings,
} from "./config";
import ThemeToggleButton from "./ThemeToggleButton";

function NavBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [anchorElStore, setAnchorElStore] = React.useState(null);
  const [anchorElInterview, setAnchorElInterview] = React.useState(null);
  const { userData, setUserData } = ContextStore();
  const navigate = useNavigate();

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleOpenStoreMenu = (event) => {
    setAnchorElStore(event.currentTarget);
  };

  const handleOpenInterviewMenu = (event) => {
    setAnchorElInterview(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleCloseStoreMenu = () => {
    setAnchorElStore(null);
  };

  const handleCloseInterviewMenu = () => {
    setAnchorElInterview(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    toast.success("Logout Successful");
    setUserData(null);
    navigate("/");
    setAnchorElUser(null);
  };

  const handleProfileNavigation = (path) => {
    setAnchorElUser(null);
    navigate(path);
  };

  return (
    <AppBar position="static" color="default" sx={{ bgcolor: "background.paper", color: "text.primary", borderBottom: 1, borderColor: "divider", boxShadow: "0 2px 14px rgba(0,0,0,.1)" }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Avatar
            component={Link}
            to="/"
            aria-label="CodeRoutine home"
            alt="CodeRoutine"
            src={codeRoutineLogo}
            sx={{ width: { xs: 40, md: 48 }, height: { xs: 40, md: 48 }, flexShrink: 0 }}
            variant="square"
          />
          <Typography
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: { xs: "none", lg: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            CodeRoutine
          </Typography>

          <Box sx={{ flexGrow: 0, display: { xs: "flex", lg: "none" } }}>
            <IconButton
              size="large"
              aria-label="Open navigation menu"
              aria-controls="mobile-navigation-menu"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="mobile-navigation-menu"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: "block", lg: "none" },
              }}
            >
              {pages
                .filter(
                  (page) =>
                    page.role === "user" ||
                    (page.role === "admin" && userData?.role === "admin")
                )
                .map((page) =>
                  page.name === "Store" ? (
                    <MenuItem key={page.name} onClick={handleOpenStoreMenu}>
                      <Typography textAlign="center">{page.name}</Typography>
                      {Boolean(anchorElStore) ? (
                        <ExpandLessIcon />
                      ) : (
                        <ExpandMoreIcon />
                      )}
                    </MenuItem>
                  ) : page.name === "Interview" ? (
                    <MenuItem key={page.name} onClick={handleOpenInterviewMenu}>
                      <Typography textAlign="center">{page.name}</Typography>
                      {Boolean(anchorElInterview) ? (
                        <ExpandLessIcon />
                      ) : (
                        <ExpandMoreIcon />
                      )}
                    </MenuItem>
                  ) : (
                    <MenuItem
                      key={page.name}
                      component={Link}
                      to={page.path}
                      onClick={handleCloseNavMenu}
                    >
                      <Typography textAlign="center">{page.name}</Typography>
                    </MenuItem>
                  )
                )}
              {!userData?.userName && [
                { label: "Sign up", path: "/signup" },
                { label: "Log in", path: "/login" },
              ].map((item) => (
                <MenuItem
                  key={item.path}
                  component={Link}
                  to={item.path}
                  onClick={handleCloseNavMenu}
                  sx={{ display: { xs: "block", sm: "none" } }}
                >
                  {item.label}
                </MenuItem>
              ))}
            </Menu>
          </Box>
          <Typography
            variant="h5"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: { xs: "flex", lg: "none" },
              flexGrow: 1,
              minWidth: 0,
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: { xs: ".06rem", sm: ".14rem" },
              color: "inherit",
              textDecoration: "none",
            }}
          >
            CodeRoutine
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: "none", lg: "flex" } }}>
            {pages
              .filter(
                (page) =>
                  page.role === "user" ||
                  (page.role === "admin" && userData?.role === "admin")
              )
              .map((page) =>
                page.name === "Store" ? (
                  <Box key={page.name} sx={{ position: "relative" }}>
                    <Button
                      onClick={handleOpenStoreMenu}
                      sx={{
                        my: 2,
                        color: "text.primary",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {page.name}
                      {Boolean(anchorElStore) ? (
                        <ExpandLessIcon />
                      ) : (
                        <ExpandMoreIcon />
                      )}
                    </Button>
                    <Menu
                      anchorEl={anchorElStore}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "left",
                      }}
                      keepMounted
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "left",
                      }}
                      open={Boolean(anchorElStore)}
                      onClose={handleCloseStoreMenu}
                    >
                      {storeSubmenuItems.map((item) => (
                        <MenuItem
                          key={item.name}
                          component={Link}
                          to={item.path}
                          onClick={handleCloseStoreMenu}
                        >
                          {item.name}
                        </MenuItem>
                      ))}
                    </Menu>
                  </Box>
                ) : page.name === "Interview" ? (
                  <Box key={page.name} sx={{ position: "relative" }}>
                    <Button
                      onClick={handleOpenInterviewMenu}
                      sx={{
                        my: 2,
                        color: "text.primary",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {page.name}
                      {Boolean(anchorElInterview) ? (
                        <ExpandLessIcon />
                      ) : (
                        <ExpandMoreIcon />
                      )}
                    </Button>
                    <Menu
                      anchorEl={anchorElInterview}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "left",
                      }}
                      keepMounted
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "left",
                      }}
                      open={Boolean(anchorElInterview)}
                      onClose={handleCloseInterviewMenu}
                    >
                      {interviewSubmenuItems.map((item) => (
                        <MenuItem
                          key={item.name}
                          component={Link}
                          to={item.path}
                          onClick={handleCloseInterviewMenu}
                        >
                          {item.name}
                        </MenuItem>
                      ))}
                    </Menu>
                  </Box>
                ) : (
                  <Button
                    key={page.name}
                    component={Link}
                    to={page.path}
                    onClick={handleCloseNavMenu}
                    sx={{ my: 2, color: "text.primary", display: "block" }}
                  >
                    {page.name}
                  </Button>
                )
              )}
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", mr: { xs: 0.5, md: 1 } }}>
            <ThemeToggleButton />
          </Box>
          {userData?.userName ? (
            <Box sx={{ flexGrow: 0 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, sm: 1.5 } }}>
                <Badge
                  color="error"
                  variant="dot"
                  overlap="circular"
                  sx={{ "& .MuiBadge-dot": { border: "2px solid", borderColor: "background.paper" } }}
                >
                  <NotificationsIcon color="action" />
                </Badge>

                <Tooltip title="Profile">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar
                      alt={userData?.userName}
                      src={
                        userData?.profilePicture ||
                        getCuteAvatar(userData?.userName)
                      }
                    />
                  </IconButton>
                </Tooltip>
              </Box>
              <Menu
                sx={{ mt: "45px" }}
                id="profile-menu"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                {settings
                  .filter(
                    (setting) =>
                      !(
                        setting.name === "Dashboard" &&
                        userData.role !== "admin"
                      )
                  )
                  .map((setting) => (
                    <MenuItem
                      key={setting.name}
                      onClick={
                        setting?.name === "Sign Out"
                          ? handleLogout
                          : () =>
                              handleProfileNavigation(
                                setting.name === "Profile"
                                  ? `${setting.path}/${userData.userName}`
                                  : setting.path
                              )
                      }
                    >
                      <Typography textAlign="center">
                        <Button
                          component={Link}
                          to={
                            setting.name === "Profile"
                              ? `${setting.path}/${userData.userName}`
                              : setting.path
                          }
                        >
                          {setting?.icon && (
                            <span style={{ marginRight: "8px" }}>
                              {setting.icon}
                            </span>
                          )}
                          {setting?.name}
                        </Button>
                      </Typography>
                    </MenuItem>
                  ))}
              </Menu>
            </Box>
          ) : (
            <>
              <Box sx={{ display: { xs: "none", sm: "flex" }, alignItems: "center", gap: 0.75, ml: 0.5 }}>
                <Button component={Link} to="/signup" size="small" sx={{ minWidth: 0, px: 1 }}>
                  Sign up
                </Button>
                <Button component={Link} to="/login" size="small" variant="contained" sx={{ minWidth: 0, px: 1.5 }}>
                  Log in
                </Button>
              </Box>
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default NavBar;
