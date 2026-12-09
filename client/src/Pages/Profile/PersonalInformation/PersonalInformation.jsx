import React, { useState } from "react";
import { Avatar, Box, Chip, IconButton, Stack, Typography } from "@mui/material";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";
import getCuteAvatar from "../../../Config/getCuteAvatar.js";
import PersonalInfoDialog from "./PersonalInfoDialog.jsx";
import { ContextStore } from "../../../Context/ContextStore.jsx";

const PersonalInformation = ({ userProfile }) => {
  const initialState = {
    firstName: userProfile?.profile?.firstName || "",
    lastName: userProfile?.profile?.lastName || "",
    headline: userProfile?.profile?.headline || "",
    currentPosition: userProfile?.profile?.currentPosition || "",
    education: userProfile?.profile?.education || "",
    city: userProfile?.profile?.city || "",
    gender: userProfile?.profile?.gender || "",
    country: userProfile?.profile?.country || "",
  };

  const [isEditing, setIsEditing] = useState(false);
  const [personalInfo, setPersonalInfo] = useState(initialState);
  const [tempPersonalInfo, setTempPersonalInfo] = useState(initialState);
  const { userData } = ContextStore();
  const isOwnProfile = userData?._id === userProfile?._id;

  const toggleEditing = () => {
    setTempPersonalInfo(personalInfo);
    setIsEditing((previous) => !previous);
  };

  const location = [personalInfo.city, personalInfo.country].filter(Boolean).join(", ");
  const displayName =
    [personalInfo.firstName, personalInfo.lastName].filter(Boolean).join(" ") ||
    userProfile?.userName ||
    "CodeRoutine member";

  return (
    <Box sx={{ px: { xs: 2, sm: 3, md: 4 }, pb: { xs: 2.5, sm: 3, md: 3.5 } }}>
      <PersonalInfoDialog
        isEditing={isEditing}
        toggleEditing={toggleEditing}
        tempPersonalInfo={tempPersonalInfo}
        setTempPersonalInfo={setTempPersonalInfo}
        setPersonalInfo={setPersonalInfo}
        userId={userProfile?._id}
        experience={userProfile?.experience}
        education={userProfile?.education}
      />

      <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "flex-end" }} justifyContent="space-between" spacing={1.5}>
        <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "flex-end" }} spacing={{ xs: 1.25, sm: 2 }}>
          <Avatar
            src={userProfile?.profile?.picture || getCuteAvatar(userProfile?.userName)}
            alt={displayName}
            sx={{
              width: { xs: 88, sm: 104, md: 116 },
              height: { xs: 88, sm: 104, md: 116 },
              mt: { xs: -7, sm: -8 },
              border: "4px solid",
              borderColor: "background.paper",
              bgcolor: "action.hover",
              boxShadow: "0 8px 24px rgba(0,0,0,.16)",
              flexShrink: 0,
            }}
          />
          <Box sx={{ minWidth: 0, pb: { sm: 0.5 } }}>
            <Stack direction="row" alignItems="center" spacing={0.75} flexWrap="wrap" useFlexGap>
              <Typography component="h1" sx={{ fontSize: { xs: "1.65rem", sm: "2rem", md: "2.25rem" }, lineHeight: 1.15, fontWeight: 850, letterSpacing: "-.045em", overflowWrap: "anywhere" }}>
                {displayName}
              </Typography>
              {isOwnProfile && (
                <IconButton
                  onClick={toggleEditing}
                  color="primary"
                  size="small"
                  aria-label="Edit personal information"
                >
                  <EditRoundedIcon fontSize="small" />
                </IconButton>
              )}
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35 }}>
              @{userProfile?.userName || "member"}
            </Typography>
            {personalInfo.headline && (
              <Typography sx={{ mt: 1, maxWidth: 650, lineHeight: 1.6 }}>
                {personalInfo.headline}
              </Typography>
            )}
          </Box>
        </Stack>
      </Stack>

      <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1} sx={{ mt: 2 }}>
        {location && (
          <Chip icon={<LocationOnRoundedIcon />} label={location} size="small" variant="outlined" sx={{ maxWidth: "100%", borderColor: "divider" }} />
        )}
        {personalInfo.currentPosition && (
          <Chip icon={<WorkRoundedIcon />} label={personalInfo.currentPosition} size="small" variant="outlined" sx={{ maxWidth: "100%", borderColor: "divider", "& .MuiChip-label": { overflow: "hidden", textOverflow: "ellipsis" } }} />
        )}
        {personalInfo.education && (
          <Chip icon={<SchoolRoundedIcon />} label={personalInfo.education} size="small" variant="outlined" sx={{ maxWidth: "100%", borderColor: "divider", "& .MuiChip-label": { overflow: "hidden", textOverflow: "ellipsis" } }} />
        )}
      </Stack>
    </Box>
  );
};

export default PersonalInformation;
