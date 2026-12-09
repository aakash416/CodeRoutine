import React from "react";
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import { GoogleLogin } from "@react-oauth/google";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { googleLogin, loginUser } from "../../Api/userApi";
import { ContextStore } from "../../Context/ContextStore";
import codeRoutineLogo from "../../assets/logo.png";

export default function SignIn() {
  const navigate = useNavigate();
  const { setUserData, setToken } = ContextStore();
  const [data, setData] = React.useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);

  React.useEffect(() => {
    document.title = "CodeRoutine | Sign In";
  }, []);

  const persistSession = (response) => {
    const token = response?.data?.token;
    const user = response?.data?.user;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setUserData(user);
    setToken(token);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    try {
      const response = await loginUser(data);
      persistSession(response);
      toast.success(response?.data?.message || "Welcome back.");
      navigate("/");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to sign in. Check your details and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSuccess = async (response) => {
    if (!response?.credential) {
      toast.error("Google sign-in did not return a credential. Please try again.");
      return;
    }
    if (isLoading) return;
    setIsLoading(true);
    try {
      const result = await googleLogin({ credential: response.credential });
      persistSession(result);
      toast.success(result?.data?.message || "Welcome back.");
      navigate("/");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Google sign-in failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleFailure = () => {
    toast.error("Google sign-in couldn’t be completed. Please try again.");
  };

  return (
    <Box component="main" sx={{ minHeight: "100%", py: { xs: 2.5, sm: 4, md: 6 }, bgcolor: "background.default", color: "text.primary" }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 2.5, md: 4 }} alignItems="stretch">
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
                minHeight: { xs: 250, md: 570 },
                overflow: "hidden",
                p: { xs: 3, sm: 4, md: 5 },
                borderRadius: { xs: 3, md: 4 },
                color: "#fff",
                background: "linear-gradient(135deg, #101a30 0%, #193a5e 58%, #176779 100%)",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  width: { xs: 210, md: 340 },
                  height: { xs: 210, md: 340 },
                  right: { xs: -110, md: -125 },
                  bottom: { xs: -130, md: -190 },
                  border: "1px solid rgba(255,255,255,.16)",
                  borderRadius: "50%",
                  boxShadow: "0 0 0 38px rgba(255,255,255,.035), 0 0 0 78px rgba(255,255,255,.025)",
                  pointerEvents: "none",
                },
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1.25} sx={{ position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "grid", placeItems: "center", width: 42, height: 42, borderRadius: 2, bgcolor: "rgba(255,255,255,.12)" }}>
                  <CodeRoundedIcon />
                </Box>
                <Typography sx={{ fontWeight: 850, letterSpacing: ".08em" }}>CODEROUTINE</Typography>
              </Stack>
              <Box sx={{ position: "relative", zIndex: 1, mt: { xs: 4, md: 0 }, maxWidth: 520 }}>
                <Typography variant="overline" sx={{ color: "#d7f58b", fontWeight: 800, letterSpacing: ".14em" }}>
                  YOUR DAILY PRACTICE STARTS HERE
                </Typography>
                <Typography component="h1" sx={{ mt: 1, fontSize: "clamp(2rem, 4vw, 3.35rem)", lineHeight: 1.07, letterSpacing: "-.05em", fontWeight: 850 }}>
                  Pick up where your progress left off.
                </Typography>
                <Typography sx={{ mt: 1.5, color: "rgba(235,243,255,.76)", lineHeight: 1.75 }}>
                  Sign in to practice problems, explore learning paths, and stay connected with the CodeRoutine community.
                </Typography>
                <Stack spacing={1.1} sx={{ mt: 3 }}>
                  {["Practice at your pace", "Track your learning journey", "Connect with fellow developers"].map((item) => (
                    <Stack key={item} direction="row" alignItems="center" spacing={1} sx={{ color: "rgba(255,255,255,.86)" }}>
                      <CheckCircleRoundedIcon sx={{ color: "#d7f58b", fontSize: 19 }} />
                      <Typography variant="body2">{item}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
              <Typography variant="caption" sx={{ position: "relative", zIndex: 1, mt: 3, color: "rgba(235,243,255,.58)" }}>
                Small steps add up. Welcome back.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                height: "100%",
                p: { xs: 2.5, sm: 4, md: 4.5 },
                border: 1,
                borderColor: "divider",
                borderRadius: { xs: 3, md: 4 },
                bgcolor: "background.paper",
              }}
            >
              <Stack alignItems="center" sx={{ mb: 3 }}>
                <Avatar component={RouterLink} to="/" aria-label="CodeRoutine home" src={codeRoutineLogo} alt="CodeRoutine" variant="rounded" sx={{ width: 52, height: 52, mb: 1.5, bgcolor: "action.hover" }} />
                <Typography component="h2" sx={{ fontSize: { xs: "1.65rem", sm: "1.9rem" }, fontWeight: 850, letterSpacing: "-.04em" }}>
                  Welcome back
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5, textAlign: "center" }}>
                  Sign in to continue your routine.
                </Typography>
              </Stack>

              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={1.75}>
                  <TextField
                    id="signin-email"
                    label="Email address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoFocus
                    fullWidth
                    required
                    value={data.email}
                    onChange={(event) => setData((current) => ({ ...current, email: event.target.value }))}
                  />
                  <TextField
                    id="signin-password"
                    label="Password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    fullWidth
                    required
                    value={data.password}
                    onChange={(event) => setData((current) => ({ ...current, password: event.target.value }))}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            onClick={() => setShowPassword((visible) => !visible)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Stack>

                <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1.25 }}>
                  Password reset isn’t available yet.
                </Typography>

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={!data.email.trim() || !data.password || isLoading}
                  sx={{ mt: 2.5, minHeight: 48, borderRadius: 2.5, fontWeight: 800 }}
                >
                  {isLoading ? <CircularProgress size={20} color="inherit" /> : "Sign in"}
                </Button>
              </Box>

              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ my: 2.5 }}>
                <Divider sx={{ flex: 1 }} />
                <Typography variant="caption" color="text.secondary">or continue with</Typography>
                <Divider sx={{ flex: 1 }} />
              </Stack>
              <Stack alignItems="center" sx={{ minHeight: 42 }}>
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleFailure}
                  theme="outline"
                  size="large"
                  shape="rectangular"
                  text="signin_with"
                />
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 3, textAlign: "center" }}>
                Don’t have an account?{" "}
                <Link component={RouterLink} to="/signup" underline="hover" sx={{ fontWeight: 750 }}>
                  Create one
                </Link>
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
