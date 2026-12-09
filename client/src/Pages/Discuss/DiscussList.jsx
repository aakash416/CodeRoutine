import React, { useMemo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import ReactTimeAgo from "react-time-ago";
import {
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import ThumbUpRoundedIcon from "@mui/icons-material/ThumbUpRounded";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import UserAvatar from "../../Component/UserAvatar";
import { ContextStore } from "../../Context/ContextStore";
import IsLogin from "../../Component/IsLogin";
import { addLikeOrRemoveLike } from "../../features/discuss/discussAction";

const DiscussList = ({ discussion: initialDiscussion }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = ContextStore();
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");
  const discussion =
    useSelector((state) =>
      state.discussions?.discussions?.find(
        (item) => item?._id === initialDiscussion?._id
      )
    ) || initialDiscussion;

  const likes = Array.isArray(discussion?.likes) ? discussion.likes : [];
  const userLikes = likes.some(
    (like) => String(like?._id || like) === String(userData?._id)
  );
  const tags = useMemo(() => {
    if (Array.isArray(discussion?.tags)) return discussion.tags;
    return typeof discussion?.tags === "string"
      ? discussion.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
      : [];
  }, [discussion?.tags]);

  const plainContent = useMemo(
    () =>
      String(discussion?.content || "")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/\s+/g, " ")
        .trim(),
    [discussion?.content]
  );
  const createdAt = discussion?.createdAt
    ? new Date(discussion.createdAt)
    : null;
  const hasValidDate =
    createdAt && Number.isFinite(createdAt.getTime());

  const handleLike = (event) => {
    event.stopPropagation();
    if (!userData?._id) {
      setLoginMessage("Sign in to like this discussion.");
      setLoginDialogOpen(true);
      return;
    }
    dispatch(addLikeOrRemoveLike(discussion?._id));
  };

  const openDiscussion = () => navigate("/discuss/" + discussion?._id);
  const authorName = discussion?.author?.userName || "CodeRoutine member";

  return (
    <Paper
      component="article"
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5, md: 3 },
        border: 1,
        borderColor: "divider",
        borderRadius: 4,
        transition: "transform .18s ease, box-shadow .18s ease, border-color .18s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          borderColor: "primary.light",
          boxShadow: "0 14px 32px rgba(22, 34, 65, .09)",
        },
        "&:focus-within": {
          outline: "3px solid",
          outlineColor: "primary.main",
          outlineOffset: 2,
        },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover": { transform: "none" },
        },
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "stretch", sm: "flex-start" }}
        spacing={{ xs: 1.5, sm: 2 }}
      >
        <UserAvatar
          userName={authorName}
          src={discussion?.author?.profile?.picture}
          component={RouterLink}
          to={"/profile/" + (discussion?.author?.userName || "")}
          size={42}
        />
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={0.75}
          >
            <Stack
              direction="row"
              alignItems="center"
              flexWrap="wrap"
              useFlexGap
              spacing={1}
            >
              <Typography
                component={RouterLink}
                to={"/profile/" + (discussion?.author?.userName || "")}
                sx={{ color: "text.primary", fontWeight: 750, textDecoration: "none", "&:hover": { color: "primary.main", textDecoration: "underline" } }}
              >
                {authorName}
              </Typography>
              {hasValidDate && (
                <Typography component="span" variant="caption" color="text.secondary">
                  <ReactTimeAgo date={createdAt} locale="en-US" />
                </Typography>
              )}
            </Stack>
            {tags.length > 0 && (
              <Stack direction="row" useFlexGap flexWrap="wrap" spacing={0.75}>
                {tags.slice(0, 3).map((tag) => (
                  <Chip
                    key={tag}
                    label={tag}
                    size="small"
                    sx={{
                      borderRadius: 1.5,
                      color: "primary.main",
                      bgcolor: "action.hover",
                      fontWeight: 700,
                      maxWidth: 150,
                    }}
                  />
                ))}
              </Stack>
            )}
          </Stack>

          <Typography
            component={RouterLink}
            to={"/discuss/" + discussion?._id}
            sx={{
              display: "inline-block",
              mt: 1.25,
              color: "text.primary",
              fontSize: { xs: "1.03rem", sm: "1.12rem" },
              lineHeight: 1.35,
              fontWeight: 820,
              letterSpacing: "-.02em",
              textDecoration: "none",
              "&:hover": { color: "primary.main" },
            }}
          >
            {discussion?.title || "Untitled discussion"}
          </Typography>

          {plainContent && (
            <Typography
              component="p"
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 0.8,
                lineHeight: 1.7,
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                overflowWrap: "anywhere",
              }}
            >
              {plainContent}
            </Typography>
          )}

          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ mt: 1.75 }}
          >
            <Tooltip title={userLikes ? "Remove your like" : "Like discussion"}>
              <IconButton
                onClick={handleLike}
                aria-label={userLikes ? "Unlike discussion" : "Like discussion"}
                size="small"
                sx={{
                  borderRadius: 2,
                  px: 1,
                  color: userLikes ? "primary.main" : "text.secondary",
                  bgcolor: userLikes ? "action.selected" : "transparent",
                }}
              >
                <ThumbUpRoundedIcon fontSize="small" />
                <Typography component="span" variant="body2" sx={{ ml: 0.75, fontWeight: 700 }}>
                  {likes.length}
                </Typography>
              </IconButton>
            </Tooltip>
            <Button
              onClick={openDiscussion}
              size="small"
              startIcon={<ChatBubbleOutlineRoundedIcon />}
              sx={{ color: "text.secondary", textTransform: "none", fontWeight: 700 }}
            >
              {Array.isArray(discussion?.comments) ? discussion.comments.length : 0} replies
            </Button>
            <Button
              onClick={openDiscussion}
              size="small"
              sx={{ ml: "auto", textTransform: "none", fontWeight: 750 }}
            >
              Join conversation
            </Button>
          </Stack>
        </Box>
      </Stack>

      <IsLogin
        setLoginDialogOpen={setLoginDialogOpen}
        loginDialogOpen={loginDialogOpen}
        message={loginMessage}
      />
    </Paper>
  );
};

export default DiscussList;
