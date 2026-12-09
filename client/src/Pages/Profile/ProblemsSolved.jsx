import React from "react";
import { Box, Grid, Paper, Typography } from "@mui/material";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";

const stats = [
  { key: "total", label: "Total solved", color: "primary.main", icon: <CheckCircleOutlineRoundedIcon /> },
  { key: "easy", label: "Easy", color: "success.main", icon: <BoltRoundedIcon /> },
  { key: "medium", label: "Medium", color: "warning.main", icon: <TrendingUpRoundedIcon /> },
  { key: "hard", label: "Hard", color: "error.main", icon: <LocalFireDepartmentRoundedIcon /> },
];

const ProblemsSolved = ({ userProfile }) => (
  <Box component="section" aria-labelledby="problems-solved-title">
    <Box sx={{ mb: 2 }}>
      <Typography id="problems-solved-title" component="h2" sx={{ fontSize: "1.25rem", fontWeight: 800 }}>
        Problems solved
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35 }}>
        A snapshot of coding practice progress.
      </Typography>
    </Box>
    <Grid container spacing={1.25}>
      {stats.map((stat) => (
        <Grid item xs={6} sm={3} key={stat.key}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 1.5, sm: 2 },
              height: "100%",
              border: 1,
              borderColor: "divider",
              borderRadius: 2.5,
              bgcolor: "background.default",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 0.5 }}>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                {stat.label}
              </Typography>
              <Box sx={{ display: "grid", placeItems: "center", color: stat.color }}>
                {stat.icon}
              </Box>
            </Box>
            <Typography sx={{ mt: 0.75, fontSize: { xs: "1.55rem", sm: "1.8rem" }, lineHeight: 1, fontWeight: 850 }}>
              {userProfile?.profile?.problemsSolved?.[stat.key] || 0}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default ProblemsSolved;
