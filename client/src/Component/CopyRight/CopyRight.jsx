import React from "react";
import {
  Box,
  Button,
  Container,
  Divider,
  Grid,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import { Link as RouterLink } from "react-router-dom";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Problems", to: "/problems" },
      { label: "Courses", to: "/courses" },
      { label: "Jobs", to: "/jobs" },
      { label: "Contest practice", to: "/contest" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Explore", to: "/explore" },
      { label: "Discussions", to: "/discuss" },
      { label: "Online interview", to: "/interview/onlineinterview" },
      { label: "Assessments", to: "/interview/assessment" },
    ],
  },
  {
    title: "Store",
    links: [
      { label: "Rewards", to: "/store/redeem" },
      { label: "Premium", to: "/store/premium" },
      { label: "My orders", to: "/settings/orders" },
    ],
  },
];

const CopyRight = () => (
  <Box
    component="footer"
    sx={{
      mt: "auto",
      bgcolor: "background.paper",
      color: "text.primary",
      borderTop: 1,
      borderColor: "divider",
    }}
  >
    <Container maxWidth="xl" sx={{ py: { xs: 4, sm: 5, md: 6 } }}>
      <Grid container spacing={{ xs: 3.5, md: 4 }}>
        <Grid item xs={12} md={5}>
          <Stack direction="row" alignItems="center" spacing={1.25}>
            <Box
              sx={{
                display: "grid",
                placeItems: "center",
                width: 40,
                height: 40,
                borderRadius: 2.5,
                color: "primary.contrastText",
                bgcolor: "primary.main",
              }}
            >
              <CodeRoundedIcon />
            </Box>
            <Typography
              component={RouterLink}
              to="/"
              sx={{
                color: "text.primary",
                textDecoration: "none",
                fontWeight: 850,
                fontSize: "1.15rem",
                letterSpacing: "-.025em",
              }}
            >
              CodeRoutine
            </Typography>
          </Stack>
          <Typography
            color="text.secondary"
            sx={{ mt: 1.5, maxWidth: 370, lineHeight: 1.7 }}
          >
            Practice, learn, and find your next opportunity in one place.
          </Typography>
          <Button
            component={RouterLink}
            to="/problems"
            variant="contained"
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{ mt: 2, borderRadius: 2.5, textTransform: "none", fontWeight: 750 }}
          >
            Start practicing
          </Button>
        </Grid>

        {footerGroups.map((group) => (
          <Grid item xs={6} sm={4} md={2.3} key={group.title}>
            <Typography
              component="h2"
              variant="subtitle2"
              sx={{ mb: 1.5, fontWeight: 850 }}
            >
              {group.title}
            </Typography>
            <Stack component="nav" aria-label={group.title + " footer links"} spacing={1.15}>
              {group.links.map((item) => (
                <Link
                  key={item.to}
                  component={RouterLink}
                  to={item.to}
                  underline="none"
                  color="text.secondary"
                  sx={{
                    width: "fit-content",
                    fontSize: ".9rem",
                    transition: "color .15s ease",
                    "&:hover": { color: "primary.main" },
                    "&:focus-visible": {
                      outline: "2px solid",
                      outlineColor: "primary.main",
                      outlineOffset: 3,
                      borderRadius: 0.5,
                    },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ my: { xs: 3, md: 4 } }} />
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "flex-start", sm: "center" }}
        justifyContent="space-between"
        spacing={1}
      >
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} CodeRoutine. All rights reserved.
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Built for your next step.
        </Typography>
      </Stack>
    </Container>
  </Box>
);

export default CopyRight;
