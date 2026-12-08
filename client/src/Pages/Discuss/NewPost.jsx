import React, { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  CircularProgress,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import ReactQuill from "react-quill";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import { useDispatch } from "react-redux";
import { createDiscuss } from "../../features/discuss/discussAction";

const NewPost = (props) => {
  const [postLoading, setPostLoading] = useState(false);
  const [newPostData, setNewPostData] = useState({
    title: "",
    content: "",
    tags: "",
  });
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const handleCreatePost = async (event) => {
    event.preventDefault();
    if (
      !newPostData.title.trim() ||
      !newPostData.content.replace(/<[^>]*>/g, "").trim() ||
      !newPostData.tags.trim()
    ) {
      setError("Add a title, post content, and at least one topic tag.");
      return;
    }

    try {
      setPostLoading(true);
      setError(null);
      await dispatch(
        createDiscuss({
          ...newPostData,
          title: newPostData.title.trim(),
          tags: newPostData.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
        })
      ).unwrap();
      setNewPostData({ title: "", content: "", tags: "" });
      props.setOpenDialog(false);
      props.setDiscussions?.();
    } catch (createError) {
      setError(
        createError?.response?.data?.message ||
          createError?.message ||
          "Your post could not be created. Please try again."
      );
    } finally {
      setPostLoading(false);
    }
  };

  const handleClose = () => {
    if (!postLoading) props.handleCloseDialog();
  };

  return (
    <Dialog
      open={props.openDialog}
      onClose={handleClose}
      aria-labelledby="new-discussion-title"
      fullWidth
      fullScreen={isSmallScreen}
      maxWidth="md"
      PaperProps={{
        sx: {
          borderRadius: { xs: 0, sm: 4 },
          bgcolor: "background.paper",
        },
      }}
    >
      <Box component="form" onSubmit={handleCreatePost}>
        <DialogTitle id="new-discussion-title" sx={{ fontWeight: 800 }}>
          Start a discussion
        </DialogTitle>
        <DialogContent dividers>
          <TextField
            autoFocus
            margin="dense"
            id="discussion-title"
            label="Title"
            type="text"
            fullWidth
            value={newPostData.title}
            onChange={(event) =>
              setNewPostData({ ...newPostData, title: event.target.value })
            }
            required
            disabled={postLoading}
          />
          <TextField
            label="Topics (comma separated)"
            fullWidth
            id="discussion-tags"
            margin="dense"
            type="text"
            value={newPostData.tags}
            onChange={(event) =>
              setNewPostData({ ...newPostData, tags: event.target.value })
            }
            helperText="Add one or more short tags, like JavaScript or interviews."
            required
            disabled={postLoading}
          />
          <Box
            sx={{
              mt: 2,
              "& .ql-toolbar.ql-snow, & .ql-container.ql-snow": {
                borderColor: "divider",
              },
              "& .ql-toolbar.ql-snow": {
                borderTopLeftRadius: 8,
                borderTopRightRadius: 8,
              },
              "& .ql-container.ql-snow": {
                borderBottomLeftRadius: 8,
                borderBottomRightRadius: 8,
                minHeight: 190,
                color: "text.primary",
                bgcolor: "background.paper",
              },
              "& .ql-editor": { minHeight: 190 },
            }}
          >
            <ReactQuill
              value={newPostData.content}
              onChange={(content) =>
                setNewPostData({ ...newPostData, content })
              }
              theme="snow"
              placeholder="Share a question, idea, or solution..."
              readOnly={postLoading}
            />
          </Box>

          {error && (
            <Typography color="error" variant="body2" sx={{ mt: 1.5 }}>
              {error}
            </Typography>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={handleClose}
            color="inherit"
            startIcon={<CloseIcon />}
            disabled={postLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            startIcon={postLoading ? <CircularProgress size={18} /> : <SendIcon />}
            disabled={postLoading}
          >
            {postLoading ? "Publishing…" : "Publish discussion"}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default NewPost;
