import React, { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  InputAdornment,
  MenuItem,
  Paper,
  Skeleton,
  Stack,
  TablePagination,
  TextField,
  Typography,
} from "@mui/material";
import AddCommentRoundedIcon from "@mui/icons-material/AddCommentRounded";
import ForumRoundedIcon from "@mui/icons-material/ForumRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import SortRoundedIcon from "@mui/icons-material/SortRounded";
import { useDispatch, useSelector } from "react-redux";
import { ContextStore } from "../../Context/ContextStore";
import IsLogin from "../../Component/IsLogin";
import { fetchDiscussions } from "../../features/discuss/discussAction";
import DiscussList from "./DiscussList";
import NewPost from "./NewPost";

const Discuss = () => {
  const dispatch = useDispatch();
  const { userData } = ContextStore();
  const {
    discussions = [],
    fetching,
    totalPages = 0,
    totalDiscussions = 0,
    error,
  } = useSelector((state) => state.discussions || {});

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loginMessage, setLoginMessage] = useState("");

  useEffect(() => {
    document.title = "CodeRoutine | Discussions";
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setDebouncedSearch(searchTerm.trim()),
      300
    );
    return () => window.clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    dispatch(
      fetchDiscussions({
        page: page + 1,
        limit: rowsPerPage,
        sortBy,
        order,
        searchTerm: debouncedSearch,
      })
    );
  }, [dispatch, page, rowsPerPage, sortBy, order, debouncedSearch]);

  const handleOpenDialog = () => {
    if (!userData?._id) {
      setLoginMessage("Sign in to start a discussion.");
      setLoginDialogOpen(true);
      return;
    }
    setOpenDialog(true);
  };

  const handleSortChange = (event) => {
    const [nextSortBy, nextOrder] = event.target.value.split(":");
    setSortBy(nextSortBy);
    setOrder(nextOrder);
    setPage(0);
  };

  const handleCreatePostSuccess = () => {
    setSearchTerm("");
    setDebouncedSearch("");
    setPage(0);
    dispatch(
      fetchDiscussions({
        page: 1,
        limit: rowsPerPage,
        sortBy,
        order,
        searchTerm: "",
      })
    );
  };

  const count = Math.max(totalDiscussions, discussions.length);
  const topicCount = discussions.length;
  const replyCount = discussions.reduce(
    (sum, discussion) =>
      sum + (Array.isArray(discussion?.comments) ? discussion.comments.length : 0),
    0
  );
  const likeCount = discussions.reduce(
    (sum, discussion) =>
      sum + (Array.isArray(discussion?.likes) ? discussion.likes.length : 0),
    0
  );

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        pb: { xs: 5, md: 9 },
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Container maxWidth="lg" sx={{ pt: { xs: 3, sm: 5, md: 7 } }}>
        <Paper
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            p: { xs: 3, sm: 4, md: 5.5 },
            borderRadius: { xs: 4, md: 5 },
            color: "#fff",
            background:
              "linear-gradient(120deg, #17213c 0%, #243b65 58%, #5260aa 100%)",
            boxShadow: "0 24px 56px rgba(25, 39, 81, .18)",
            "&::after": {
              content: '""',
              position: "absolute",
              width: { xs: 180, md: 320 },
              height: { xs: 180, md: 320 },
              right: { xs: -95, md: 35 },
              bottom: { xs: -120, md: -180 },
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.18)",
              boxShadow:
                "0 0 0 36px rgba(255,255,255,.035), 0 0 0 74px rgba(255,255,255,.025)",
              pointerEvents: "none",
            },
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
            spacing={3}
            sx={{ position: "relative", zIndex: 1 }}
          >
            <Box sx={{ maxWidth: 650 }}>
              <Chip
                icon={<ForumRoundedIcon sx={{ color: "inherit !important" }} />}
                label="The community workspace"
                sx={{
                  mb: 2,
                  color: "#d9e4ff",
                  bgcolor: "rgba(255,255,255,.1)",
                  border: "1px solid rgba(255,255,255,.16)",
                  fontWeight: 700,
                }}
              />
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: "2.2rem", sm: "2.8rem", md: "3.35rem" },
                  lineHeight: 1.05,
                  fontWeight: 850,
                  letterSpacing: "-.045em",
                }}
              >
                Share ideas.
                <Box component="span" sx={{ color: "#b9c1ff" }}> Solve together.</Box>
              </Typography>
              <Typography
                sx={{
                  mt: 1.75,
                  maxWidth: 590,
                  color: "rgba(255,255,255,.75)",
                  lineHeight: 1.7,
                  fontSize: { xs: ".98rem", sm: "1.05rem" },
                }}
              >
                Ask a question, share what you’re learning, and find thoughtful
                answers from fellow developers.
              </Typography>
            </Box>
            <Button
              onClick={handleOpenDialog}
              variant="contained"
              startIcon={<AddCommentRoundedIcon />}
              sx={{
                minHeight: 48,
                px: 2.5,
                flexShrink: 0,
                borderRadius: 2.5,
                bgcolor: "#fff",
                color: "#26365b",
                fontWeight: 800,
                "&:hover": { bgcolor: "#eef1ff" },
              }}
            >
              Start a discussion
            </Button>
          </Stack>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: { xs: 1, sm: 1.5 },
              mt: 4,
              maxWidth: 660,
              position: "relative",
              zIndex: 1,
            }}
          >
            {[
              ["Topics on this page", topicCount],
              ["Replies", replyCount],
              ["Appreciations", likeCount],
            ].map(([label, value]) => (
              <Box
                key={label}
                sx={{
                  p: { xs: 1.5, sm: 2 },
                  borderRadius: 3,
                  bgcolor: "rgba(255,255,255,.08)",
                  border: "1px solid rgba(255,255,255,.12)",
                }}
              >
                <Typography sx={{ fontSize: { xs: "1.4rem", sm: "1.7rem" }, fontWeight: 800 }}>
                  {value}
                </Typography>
                <Typography sx={{ color: "rgba(255,255,255,.68)", fontSize: { xs: ".66rem", sm: ".8rem" } }}>
                  {label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Paper>

        <Box sx={{ mt: { xs: 4, md: 5.5 } }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "stretch", md: "center" }}
            justifyContent="space-between"
            spacing={2}
            sx={{ mb: 2.5 }}
          >
            <Box>
              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: "1.65rem", sm: "2rem" },
                  fontWeight: 850,
                  letterSpacing: "-.035em",
                }}
              >
                Recent conversations
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.4 }}>
                {count} {count === 1 ? "discussion" : "discussions"} to explore
              </Typography>
            </Box>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25}>
              <TextField
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value);
                  setPage(0);
                }}
                placeholder="Search discussion titles"
                aria-label="Search discussion titles"
                size="small"
                sx={{
                  minWidth: { sm: 280 },
                  "& .MuiOutlinedInput-root": {
                    bgcolor: "background.paper",
                    borderRadius: 3,
                    minHeight: 46,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRoundedIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                select
                size="small"
                value={sortBy + ":" + order}
                onChange={handleSortChange}
                aria-label="Sort discussions"
                sx={{
                  minWidth: { xs: "100%", sm: 190 },
                  "& .MuiOutlinedInput-root": {
                    bgcolor: "background.paper",
                    borderRadius: 3,
                    minHeight: 46,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SortRoundedIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="createdAt:desc">Newest first</MenuItem>
                <MenuItem value="createdAt:asc">Oldest first</MenuItem>
                <MenuItem value="title:asc">Title A–Z</MenuItem>
                <MenuItem value="title:desc">Title Z–A</MenuItem>
              </TextField>
            </Stack>
          </Stack>

          {error && !fetching && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {typeof error === "string"
                ? error
                : error?.message || "Could not load discussions. Please try again."}
            </Alert>
          )}

          {fetching ? (
            <Stack spacing={1.5}>
              {Array.from({ length: 4 }).map((_, index) => (
                <Paper key={index} elevation={0} sx={{ p: { xs: 2, sm: 2.5 }, borderRadius: 4, border: 1, borderColor: "divider" }}>
                  <Skeleton width="30%" height={28} />
                  <Skeleton width="70%" height={38} />
                  <Skeleton width="90%" />
                  <Skeleton width="25%" />
                </Paper>
              ))}
            </Stack>
          ) : discussions.length > 0 ? (
            <Stack spacing={1.5}>
              {discussions.map((discussion) => (
                <DiscussList key={discussion._id} discussion={discussion} />
              ))}
            </Stack>
          ) : (
            <Paper
              elevation={0}
              sx={{
                py: { xs: 6, md: 8 },
                px: 3,
                textAlign: "center",
                border: 1,
                borderStyle: "dashed",
                borderColor: "divider",
                borderRadius: 4,
              }}
            >
              <ForumRoundedIcon sx={{ fontSize: 42, color: "text.secondary" }} />
              <Typography component="h3" variant="h6" sx={{ mt: 1, fontWeight: 800 }}>
                {debouncedSearch ? "No discussions found" : "Start the conversation"}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.75 }}>
                {debouncedSearch
                  ? "Try another title or clear your search."
                  : "Share a question, an idea, or something you’ve learned."}
              </Typography>
              {debouncedSearch ? (
                <Button
                  onClick={() => setSearchTerm("")}
                  sx={{ mt: 1.5, textTransform: "none", fontWeight: 750 }}
                >
                  Clear search
                </Button>
              ) : (
                <Button
                  onClick={() => setOpenDialog(true)}
                  startIcon={<AddCommentRoundedIcon />}
                  sx={{ mt: 1.5, textTransform: "none", fontWeight: 750 }}
                >
                  Create the first post
                </Button>
              )}
            </Paper>
          )}

          {!fetching && count > 0 && (
            <Paper
              elevation={0}
              sx={{
                mt: 2,
                overflow: "hidden",
                border: 1,
                borderColor: "divider",
                borderRadius: 3,
                bgcolor: "background.paper",
              }}
            >
              <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={count}
                rowsPerPage={rowsPerPage}
                page={Math.min(page, Math.max(0, totalPages - 1))}
                onPageChange={(_, newPage) => setPage(newPage)}
                onRowsPerPageChange={(event) => {
                  setRowsPerPage(parseInt(event.target.value, 10));
                  setPage(0);
                }}
                sx={{
                  "& .MuiTablePagination-toolbar": {
                    px: { xs: 1, sm: 2 },
                    flexWrap: { xs: "wrap", sm: "nowrap" },
                    justifyContent: "center",
                  },
                }}
              />
            </Paper>
          )}
        </Box>
      </Container>

      <NewPost
        openDialog={openDialog}
        handleCloseDialog={() => setOpenDialog(false)}
        setDiscussions={handleCreatePostSuccess}
        setOpenDialog={setOpenDialog}
      />
      <IsLogin
        setLoginDialogOpen={setLoginDialogOpen}
        loginDialogOpen={loginDialogOpen}
        message={loginMessage}
      />
    </Box>
  );
};

export default Discuss;
