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
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { registerUser } from "../../Api/userApi";
import codeRoutineLogo from "../../assets/logo.png";

export default function SignUp() {
  const navigate = useNavigate();
  const [data, setData] = React.useState({
    userName: "",
    password: "",
    confirmPassword: "",
    email: "",
  });
  const [isLoading, setIsLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  React.useEffect(() => {
    document.title = "CodeRoutine | Sign Up";
  }, []);

  const passwordsMatch = data.password === data.confirmPassword;
  const canSubmit =
    data.userName.trim() &&
    data.email.trim() &&
    data.password &&
    data.confirmPassword &&
    passwordsMatch &&
    !isLoading;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLoading) return;
    if (!passwordsMatch) {
      toast.error("Passwords do not match.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await registerUser(data);
      toast.success(response?.data?.message || "Account created. Please sign in.");
      navigate("/login");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to create your account. Check your details and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (field) => (event) => {
    setData((current) => ({ ...current, [field]: event.target.value }));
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
                minHeight: { xs: 245, md: 600 },
                overflow: "hidden",
                p: { xs: 3, sm: 4, md: 5 },
                borderRadius: { xs: 3, md: 4 },
                color: "#fff",
                background: "linear-gradient(135deg, #171b35 0%, #2a3960 58%, #5554a0 100%)",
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
                <Typography variant="overline" sx={{ color: "#dcdcff", fontWeight: 800, letterSpacing: ".14em" }}>
                  START YOUR NEXT CHAPTER
                </Typography>
                <Typography component="h1" sx={{ mt: 1, fontSize: "clamp(2rem, 4vw, 3.35rem)", lineHeight: 1.07, letterSpacing: "-.05em", fontWeight: 850 }}>
                  Make a little progress, every day.
                </Typography>
                <Typography sx={{ mt: 1.5, color: "rgba(255,255,255,.76)", lineHeight: 1.75 }}>
                  Create an account to practice problems, find learning paths, and build a coding routine that lasts.
                </Typography>
                <Stack spacing={1.1} sx={{ mt: 3 }}>
                  {["Start with problems at your level", "Explore topics and courses", "Keep your learning in one place"].map((item) => (
                    <Stack key={item} direction="row" alignItems="center" spacing={1} sx={{ color: "rgba(255,255,255,.88)" }}>
                      <CheckCircleRoundedIcon sx={{ color: "#dcdcff", fontSize: 19 }} />
                      <Typography variant="body2">{item}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
              <Typography variant="caption" sx={{ position: "relative", zIndex: 1, mt: 3, color: "rgba(255,255,255,.58)" }}>
                Your first step can be a small one.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper elevation={0} sx={{ height: "100%", p: { xs: 2.5, sm: 4, md: 4.5 }, border: 1, borderColor: "divider", borderRadius: { xs: 3, md: 4 }, bgcolor: "background.paper" }}>
              <Stack alignItems="center" sx={{ mb: 3 }}>
                <Avatar component={RouterLink} to="/" aria-label="CodeRoutine home" src={codeRoutineLogo} alt="CodeRoutine" variant="rounded" sx={{ width: 52, height: 52, mb: 1.5, bgcolor: "action.hover" }} />
                <Typography component="h2" sx={{ fontSize: { xs: "1.65rem", sm: "1.9rem" }, fontWeight: 850, letterSpacing: "-.04em" }}>
                  Create your account
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5, textAlign: "center" }}>
                  Start building your coding routine today.
                </Typography>
              </Stack>

              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={1.5}>
                  <TextField
                    id="signup-username"
                    label="Username"
                    name="userName"
                    autoComplete="username"
                    autoFocus
                    fullWidth
                    required
                    value={data.userName}
                    onChange={updateField("userName")}
                  />
                  <TextField
                    id="signup-email"
                    label="Email address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    fullWidth
                    required
                    value={data.email}
                    onChange={updateField("email")}
                  />
                  <TextField
                    id="signup-password"
                    label="Password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    fullWidth
                    required
                    value={data.password}
                    onChange={updateField("password")}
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
                  <TextField
                    id="signup-confirm-password"
                    label="Confirm password"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    fullWidth
                    required
                    value={data.confirmPassword}
                    onChange={updateField("confirmPassword")}
                    error={Boolean(data.confirmPassword) && !passwordsMatch}
                    helperText={Boolean(data.confirmPassword) && !passwordsMatch ? "Passwords do not match." : " "}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            aria-label={showConfirmPassword ? "Hide confirmation password" : "Show confirmation password"}
                            onClick={() => setShowConfirmPassword((visible) => !visible)}
                            edge="end"
                          >
                            {showConfirmPassword ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Stack>

                <Button type="submit" fullWidth variant="contained" disabled={!canSubmit} sx={{ mt: 2.5, minHeight: 48, borderRadius: 2.5, fontWeight: 800 }}>
                  {isLoading ? <CircularProgress size={20} color="inherit" /> : "Create account"}
                </Button>
              </Box>

              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ my: 2.5 }}>
                <Divider sx={{ flex: 1 }} />
                <Typography variant="caption" color="text.secondary">ALREADY HERE?</Typography>
                <Divider sx={{ flex: 1 }} />
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
                Already have an account?{" "}
                <Link component={RouterLink} to="/login" underline="hover" sx={{ fontWeight: 750 }}>
                  Sign in
                </Link>
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
