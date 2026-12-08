import React, { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  MenuItem,
  Pagination,
  Paper,
  Stack,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import RedeemRoundedIcon from "@mui/icons-material/RedeemRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ShoppingBagRoundedIcon from "@mui/icons-material/ShoppingBagRounded";
import SortRoundedIcon from "@mui/icons-material/SortRounded";
import StarsRoundedIcon from "@mui/icons-material/StarsRounded";
import { Link as RouterLink } from "react-router-dom";
import { data as rewards } from "./Config.js";

const FAVORITES_KEY = "coderoutine-store-favorites";
const PAGE_SIZE = 6;
const categories = ["All", "Digital", "Apparel", "Accessories", "Saved"];

const getSavedFavorites = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const getCoinCost = (value) => Number(String(value ?? 0).replace(/,/g, "")) || 0;
const formatCoinCost = (value) => getCoinCost(value).toLocaleString();

const Redeem = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState(getSavedFavorites);
  const [selectedReward, setSelectedReward] = useState(null);
  const theme = useTheme();
  const fullScreenDialog = useMediaQuery(theme.breakpoints.down("sm"));

  React.useEffect(() => {
    document.title = "CodeRoutine | Rewards";
  }, []);

  const categoryCount = new Set(rewards.map((reward) => reward.category)).size;
  const filteredRewards = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matching = rewards.filter((reward) => {
      const matchesCategory =
        category === "All" ||
        (category === "Saved"
          ? favorites.includes(reward.biggerText)
          : reward.category === category);
      const matchesSearch =
        !query ||
        (reward.biggerText + " " + reward.smallerText + " " + reward.category)
          .toLowerCase()
          .includes(query);
      return matchesCategory && matchesSearch;
    });
    if (sortBy === "cost-asc") {
      return matching.sort((a, b) => getCoinCost(a.coins) - getCoinCost(b.coins));
    }
    if (sortBy === "cost-desc") {
      return matching.sort((a, b) => getCoinCost(b.coins) - getCoinCost(a.coins));
    }
    return matching;
  }, [category, favorites, search, sortBy]);

  const pageCount = Math.max(1, Math.ceil(filteredRewards.length / PAGE_SIZE));
  const visibleRewards = filteredRewards.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const toggleFavorite = (rewardName) => {
    const nextFavorites = favorites.includes(rewardName)
      ? favorites.filter((name) => name !== rewardName)
      : [...favorites, rewardName];
    setFavorites(nextFavorites);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(nextFavorites));
    } catch {
      // Favorites still work for this session if storage is unavailable.
    }
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setPage(1);
  };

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
              "linear-gradient(120deg, #17213b 0%, #2d426a 56%, #826247 100%)",
            boxShadow: "0 24px 56px rgba(31, 42, 67, .2)",
            "&::after": {
              content: '""',
              position: "absolute",
              width: { xs: 180, md: 320 },
              height: { xs: 180, md: 320 },
              right: { xs: -95, md: 40 },
              top: { xs: -120, md: -180 },
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.18)",
              boxShadow:
                "0 0 0 38px rgba(255,255,255,.035), 0 0 0 78px rgba(255,255,255,.025)",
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
            <Box sx={{ maxWidth: 660 }}>
              <Chip
                icon={<RedeemRoundedIcon sx={{ color: "inherit !important" }} />}
                label="CodeRoutine rewards"
                sx={{
                  mb: 2,
                  color: "#ffe4b0",
                  bgcolor: "rgba(255,255,255,.1)",
                  border: "1px solid rgba(255,255,255,.16)",
                  fontWeight: 700,
                }}
              />
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: "2.25rem", sm: "2.9rem", md: "3.45rem" },
                  lineHeight: 1.04,
                  letterSpacing: "-.05em",
                  fontWeight: 850,
                }}
              >
                A little reward
                <Box component="span" sx={{ color: "#ffd485" }}> for your hard work.</Box>
              </Typography>
              <Typography
                sx={{
                  mt: 1.75,
                  maxWidth: 600,
                  color: "rgba(255,255,255,.76)",
                  lineHeight: 1.7,
                  fontSize: { xs: ".98rem", sm: "1.06rem" },
                }}
              >
                Explore digital perks and CodeRoutine gear. Save your favorites
                and compare coin costs before choosing a reward.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ mt: 3 }}>
                <Button
                  href="#reward-catalog"
                  variant="contained"
                  startIcon={<ShoppingBagRoundedIcon />}
                  sx={{
                    minHeight: 46,
                    px: 2.25,
                    color: "#3e2f20",
                    bgcolor: "#fff",
                    borderRadius: 2.5,
                    fontWeight: 800,
                    "&:hover": { bgcolor: "#fff3df" },
                  }}
                >
                  Browse rewards
                </Button>
                <Button
                  component={RouterLink}
                  to="/store/premium"
                  variant="outlined"
                  startIcon={<StarsRoundedIcon />}
                  sx={{
                    minHeight: 46,
                    px: 2.25,
                    color: "#fff",
                    borderColor: "rgba(255,255,255,.42)",
                    borderRadius: 2.5,
                    fontWeight: 750,
                    "&:hover": {
                      borderColor: "#fff",
                      bgcolor: "rgba(255,255,255,.08)",
                    },
                  }}
                >
                  Premium plans
                </Button>
                <Button
                  component={RouterLink}
                  to="/settings/orders"
                  variant="outlined"
                  startIcon={<ReceiptLongRoundedIcon />}
                  sx={{
                    minHeight: 46,
                    px: 2.25,
                    color: "#fff",
                    borderColor: "rgba(255,255,255,.42)",
                    borderRadius: 2.5,
                    fontWeight: 750,
                    "&:hover": {
                      borderColor: "#fff",
                      bgcolor: "rgba(255,255,255,.08)",
                    },
                  }}
                >
                  My orders
                </Button>
              </Stack>
            </Box>
            <Box
              sx={{
                display: { xs: "none", sm: "grid" },
                width: { sm: 150, md: 190 },
                height: { sm: 150, md: 190 },
                flexShrink: 0,
                placeItems: "center",
                borderRadius: "50%",
                color: "#ffd485",
                bgcolor: "rgba(255,255,255,.09)",
                border: "1px solid rgba(255,255,255,.15)",
              }}
            >
              <RedeemRoundedIcon sx={{ fontSize: { sm: 76, md: 96 } }} />
            </Box>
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
              ["Rewards", rewards.length],
              ["Categories", categoryCount],
              ["Saved", favorites.length],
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
                <Typography sx={{ color: "rgba(255,255,255,.7)", fontSize: { xs: ".68rem", sm: ".8rem" } }}>
                  {label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Paper>

        <Box id="reward-catalog" sx={{ mt: { xs: 4, md: 5.5 }, scrollMarginTop: 24 }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "stretch", md: "flex-end" }}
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
                Reward catalog
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.4 }}>
                {filteredRewards.length} {filteredRewards.length === 1 ? "reward" : "rewards"} to explore
              </Typography>
            </Box>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25}>
              <TextField
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search rewards"
                aria-label="Search rewards"
                size="small"
                sx={{
                  minWidth: { sm: 260 },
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
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label="Sort rewards"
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
                <MenuItem value="featured">Featured</MenuItem>
                <MenuItem value="cost-asc">Cost: low to high</MenuItem>
                <MenuItem value="cost-desc">Cost: high to low</MenuItem>
              </TextField>
            </Stack>
          </Stack>

          <Tabs
            value={category}
            onChange={(_, value) => {
              setCategory(value);
              setPage(1);
            }}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            aria-label="Filter rewards by category"
            sx={{
              mb: 2.5,
              minHeight: 42,
              "& .MuiTab-root": {
                minHeight: 42,
                minWidth: { xs: 95, sm: 120 },
                px: 1.5,
                textTransform: "none",
                fontWeight: 750,
              },
            }}
          >
            {categories.map((item) => (
              <Tab
                key={item}
                value={item}
                label={item === "All" ? "All rewards" : item}
              />
            ))}
          </Tabs>

          {visibleRewards.length > 0 ? (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  sm: "repeat(2, minmax(0, 1fr))",
                  lg: "repeat(3, minmax(0, 1fr))",
                },
                gap: { xs: 1.5, md: 2 },
              }}
            >
              {visibleRewards.map((reward) => {
                const isFavorite = favorites.includes(reward.biggerText);
                return (
                  <Card
                    component="article"
                    key={reward.biggerText}
                    elevation={0}
                    sx={{
                      position: "relative",
                      overflow: "hidden",
                      minWidth: 0,
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 4,
                      bgcolor: "background.paper",
                      transition: "transform .2s ease, box-shadow .2s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 18px 38px rgba(34, 42, 64, .12)",
                      },
                      "@media (prefers-reduced-motion: reduce)": {
                        transition: "none",
                        "&:hover": { transform: "none" },
                      },
                    }}
                  >
                    <Box sx={{ position: "relative", bgcolor: "action.hover" }}>
                      <Box
                        component="img"
                        src={reward.image}
                        alt={reward.biggerText}
                        loading="lazy"
                        sx={{
                          display: "block",
                          width: "100%",
                          height: { xs: 220, sm: 235 },
                          objectFit: "cover",
                        }}
                      />
                      <Tooltip title={isFavorite ? "Remove from saved" : "Save reward"}>
                        <IconButton
                          onClick={() => toggleFavorite(reward.biggerText)}
                          aria-label={isFavorite ? "Remove saved reward" : "Save reward"}
                          aria-pressed={isFavorite}
                          sx={{
                            position: "absolute",
                            top: 12,
                            right: 12,
                            bgcolor: "background.paper",
                            color: isFavorite ? "error.main" : "text.secondary",
                            boxShadow: 1,
                            "&:hover": { bgcolor: "background.paper" },
                          }}
                        >
                          {isFavorite ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <CardContent sx={{ p: 2.5 }}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                        <Chip
                          label={reward.category}
                          size="small"
                          color="primary"
                          variant="outlined"
                          sx={{ borderRadius: 1.5, fontWeight: 700 }}
                        />
                        <Chip
                          icon={<StarsRoundedIcon />}
                          label={formatCoinCost(reward.coins) + " coins"}
                          size="small"
                          sx={{
                            color: "text.primary",
                            bgcolor: "action.hover",
                            fontWeight: 750,
                            "& .MuiChip-icon": { color: "#d79a23" },
                          }}
                        />
                      </Stack>
                      <Typography
                        component="h3"
                        sx={{ mt: 1.5, fontSize: "1.08rem", fontWeight: 800, lineHeight: 1.35 }}
                      >
                        {reward.biggerText}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.7, lineHeight: 1.6, minHeight: "3.2em" }}
                      >
                        {reward.smallerText}
                      </Typography>
                      <Button
                        onClick={() => setSelectedReward(reward)}
                        fullWidth
                        variant="contained"
                        endIcon={<ArrowForwardRoundedIcon />}
                        sx={{ mt: 2, justifyContent: "space-between", borderRadius: 2.5, py: 1, fontWeight: 750 }}
                      >
                        View reward
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </Box>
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
              <ShoppingBagRoundedIcon sx={{ fontSize: 42, color: "text.secondary" }} />
              <Typography component="h3" variant="h6" sx={{ mt: 1, fontWeight: 800 }}>
                {category === "Saved" ? "No saved rewards yet" : "No rewards match"}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.75 }}>
                {category === "Saved"
                  ? "Tap the heart on a reward to keep it here."
                  : "Try another search or category."}
              </Typography>
              {(search || category !== "All") && (
                <Button onClick={clearFilters} sx={{ mt: 1.5, textTransform: "none" }}>
                  Clear filters
                </Button>
              )}
            </Paper>
          )}

          {pageCount > 1 && (
            <Stack alignItems="center" sx={{ mt: 4 }}>
              <Pagination
                count={pageCount}
                page={page}
                onChange={(_, nextPage) => {
                  setPage(nextPage);
                  document
                    .getElementById("reward-catalog")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                color="primary"
                shape="rounded"
                siblingCount={0}
                boundaryCount={1}
                aria-label="Reward pages"
              />
            </Stack>
          )}
        </Box>
      </Container>

      <Dialog
        open={Boolean(selectedReward)}
        onClose={() => setSelectedReward(null)}
        fullWidth
        fullScreen={fullScreenDialog}
        maxWidth="sm"
        aria-labelledby="reward-dialog-title"
        PaperProps={{
          sx: {
            borderRadius: { xs: 0, sm: 4 },
            bgcolor: "background.paper",
          },
        }}
      >
        {selectedReward && (
          <>
            <DialogTitle id="reward-dialog-title" sx={{ fontWeight: 800 }}>
              Reward details
            </DialogTitle>
            <DialogContent dividers>
              <Box
                component="img"
                src={selectedReward.image}
                alt={selectedReward.biggerText}
                sx={{
                  display: "block",
                  width: "100%",
                  maxHeight: 300,
                  objectFit: "cover",
                  borderRadius: 3,
                  mb: 2,
                }}
              />
              <Chip label={selectedReward.category} size="small" color="primary" variant="outlined" />
              <Typography variant="h5" sx={{ mt: 1.5, fontWeight: 800 }}>
                {selectedReward.biggerText}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.7 }}>
                {selectedReward.smallerText}
              </Typography>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2 }}>
                <StarsRoundedIcon sx={{ color: "#d79a23" }} />
                <Typography sx={{ fontWeight: 800 }}>
                  {formatCoinCost(selectedReward.coins)} coins
                </Typography>
              </Stack>
              <Alert severity="info" sx={{ mt: 2 }}>
                Reward checkout isn’t connected yet. This page currently lets you browse and save rewards.
              </Alert>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setSelectedReward(null)} color="inherit">
                Close
              </Button>
              <Button
                component={RouterLink}
                to="/problems"
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={() => setSelectedReward(null)}
              >
                Browse problems
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Redeem;
