import React from "react";
import { Box, Button, Paper, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import UserAvatar from "../../../../Component/UserAvatar";
import { ContextStore } from "../../../../Context/ContextStore";

function Welcome() {
  const navigate = useNavigate();
  const { userData } = ContextStore();

  const buttonStyle = {
    borderRadius: "40px",
    whiteSpace: "nowrap",
    mt: { xs: 2, sm: 0 },
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 2,
        mb: 2,
        background: "linear-gradient(135deg, #e3f2fd, #ffffff)",
        borderRadius: 2,
      }}
    >
      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems="center"
        sx={{
          padding: 2,
          gap: 2,
        }}
        borderRadius="20px"
      >
        <Box display="flex" gap={2} alignItems="center" flexShrink={1}>
          <UserAvatar
            userName={userData?.userName}
            src={userData?.profilePicture || userData?.profile?.picture}
            size={50}
            onClick={() => navigate(`/profile/${userData?.userName}`)}
          />
          <Box>
            <Typography variant="h6" fontWeight="bold">
              Welcome {userData?.userName}
            </Typography>
            <Typography variant="body2" sx={{ color: "red" }}>
              Your credentials are being reviewed by the Coderoutine Admin Team.
              The verification process usually takes up to two business days.
            </Typography>
          </Box>
        </Box>
        <Box flexShrink={0}>
          <Button
            variant="contained"
            sx={buttonStyle}
            component={Link}
            to="/jobs/postjobs"
          >
            Post A Job
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}

export default Welcome;
