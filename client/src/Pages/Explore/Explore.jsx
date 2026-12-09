import React, { useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import PaidRoundedIcon from "@mui/icons-material/PaidRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { Link as RouterLink } from "react-router-dom";
import { data } from "./Config";

function Explore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All paths");

  React.useEffect(() => {
    document.title = "CodeRoutine | Explore";
  }, []);

  const categories = useMemo(
    () => ["All paths", ...new Set(data.map((item) => item.category))],
    []
  );
  const featuredItem =
    data.find((item) => item.category === "Algorithms") ?? data[0];

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return data.filter((item) => {
      const matchesCategory =
        selectedCategory === "All paths" || item.category === selectedCategory;
      const searchableText =
        (item.biggerText + " " + item.smallerText + " " + item.category).toLowerCase();
      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [searchQuery, selectedCategory]);

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        pb: { xs: 7, md: 10 },
        background:
          "radial-gradient(ellipse at 88% 7%, rgba(52, 129, 235, .1), transparent 26%), var(--app-page-bg)",
      }}
    >
      <Box
        component="section"
        aria-labelledby="explore-title"
        sx={{
          position: "relative",
          overflow: "hidden",
          color: "white",
          background:
            "linear-gradient(125deg, #101a30 0%, #142b4d 58%, #174b68 100%)",
          "&::before": {
            content: '""',
            position: "absolute",
            width: { xs: 260, md: 420 },
            height: { xs: 260, md: 420 },
            border: "1px solid rgba(255,255,255,.1)",
            borderRadius: "50%",
            right: { xs: -130, md: "35%" },
            top: { xs: -100, md: -260 },
            boxShadow:
              "0 0 0 44px rgba(255,255,255,.025), 0 0 0 92px rgba(255,255,255,.02)",
            pointerEvents: "none",
          },
        }}
      >
        <Container maxWidth="xl" sx={{ position: "relative", py: { xs: 6, sm: 8, md: 10 } }}>
          <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
            <Grid item xs={12} md={7}>
              <Stack spacing={2.5} sx={{ maxWidth: 700 }}>
                <Chip
                  icon={<AutoAwesomeRoundedIcon />}
                  label="YOUR NEXT SKILL STARTS HERE"
                  sx={{
                    alignSelf: "flex-start",
                    color: "#c5f36b",
                    bgcolor: "rgba(197,243,107,.1)",
                    border: "1px solid rgba(197,243,107,.25)",
                    fontWeight: 700,
                    letterSpacing: ".04em",
                    "& .MuiChip-icon": { color: "#c5f36b" },
                  }}
                />
                <Typography
                  id="explore-title"
                  component="h1"
                  sx={{
                    fontSize: "clamp(2.5rem, 6vw, 4.6rem)",
                    lineHeight: 1.04,
                    fontWeight: 800,
                    letterSpacing: "-.05em",
                  }}
                >
                  Explore more.
                  <Box component="span" sx={{ display: "block", color: "#c5f36b" }}>
                    Become more.
                  </Box>
                </Typography>
                <Typography
                  sx={{
                    maxWidth: 590,
                    color: "rgba(235,243,255,.78)",
                    fontSize: { xs: "1rem", sm: "1.15rem" },
                    lineHeight: 1.75,
                  }}
                >
                  Find focused guides, sharpen your fundamentals, and prepare
                  for the interviews ahead.
                </Typography>
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                  <Chip
                    label={data.length + " curated paths"}
                    sx={{
                      color: "white",
                      bgcolor: "rgba(255,255,255,.1)",
                      border: "1px solid rgba(255,255,255,.14)",
                    }}
                  />
                  <Chip
                    label="Learn at your pace"
                    sx={{
                      color: "white",
                      bgcolor: "rgba(255,255,255,.1)",
                      border: "1px solid rgba(255,255,255,.14)",
                    }}
                  />
                </Stack>
              </Stack>
            </Grid>
            <Grid item xs={12} md={5}>
              <Card
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  width: "100%",
                  maxWidth: 500,
                  mx: { xs: "auto", md: "auto" },
                  borderRadius: 4,
                  bgcolor: "#14233b",
                  border: "1px solid rgba(255,255,255,.16)",
                  boxShadow: "0 30px 90px rgba(0,0,0,.32)",
                  transform: { md: "rotate(1deg)" },
                }}
              >
                <CardActionArea
                  component={RouterLink}
                  to={featuredItem.id === 2 ? "/courses/data-structures-and-algorithms" : "/underconstruction"}
                  aria-label={"Explore " + featuredItem.biggerText}
                >
                  <CardMedia
                    component="img"
                    image={featuredItem.image}
                    alt={featuredItem.biggerText}
                    sx={{
                      height: { xs: 210, sm: 250, md: 290 },
                      objectFit: "cover",
                      opacity: 0.78,
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(10,20,38,0) 20%, rgba(10,20,38,.94) 100%)",
                    }}
                  />
                  <CardContent
                    sx={{
                      position: "absolute",
                      inset: "auto 0 0",
                      zIndex: 1,
                      color: "white",
                      p: { xs: 2.5, sm: 3 },
                    }}
                  >
                    <Chip
                      label="FEATURED PATH"
                      size="small"
                      sx={{
                        mb: 1.2,
                        color: "#c5f36b",
                        bgcolor: "rgba(197,243,107,.13)",
                        fontWeight: 700,
                      }}
                    />
                    <Typography component="h2" variant="h5" sx={{ fontWeight: 800 }}>
                      {featuredItem.biggerText}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={0.7} sx={{ mt: 1 }}>
                      <Typography variant="body2" sx={{ color: "rgba(255,255,255,.78)" }}>
                        Explore the path
                      </Typography>
                      <ArrowForwardRoundedIcon fontSize="small" />
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container
        component="section"
        maxWidth="xl"
        sx={{ pt: { xs: 5, md: 7 } }}
        aria-labelledby="catalog-title"
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ xs: "stretch", md: "flex-end" }}
          justifyContent="space-between"
          spacing={2.5}
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{ color: "primary.main", fontWeight: 800, letterSpacing: ".14em" }}
            >
              THE EXPLORE LIBRARY
            </Typography>
            <Typography
              id="catalog-title"
              component="h2"
              sx={{
                mt: 0.4,
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                lineHeight: 1.15,
                fontWeight: 800,
                letterSpacing: "-.035em",
              }}
            >
              Pick a path. Start growing.
            </Typography>
            <Typography sx={{ mt: 1, color: "text.secondary" }}>
              Browse interview guides, core concepts, and company prep.
            </Typography>
          </Box>
          <Paper
            component="form"
            onSubmit={(event) => event.preventDefault()}
            elevation={0}
            sx={{
              width: { xs: "100%", md: 380 },
              maxWidth: "100%",
              border: 1,
              borderColor: "divider",
              borderRadius: 3,
              bgcolor: "background.paper",
            }}
          >
            <TextField
              fullWidth
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search guides and topics..."
              aria-label="Search explore library"
              size="medium"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  "& fieldset": { border: 0 },
                },
              }}
            />
          </Paper>
        </Stack>

        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          flexWrap="wrap"
          sx={{ mb: 3.5 }}
          aria-label="Filter explore paths by category"
        >
          {categories.map((category) => (
            <Chip
              key={category}
              clickable
              label={category}
              onClick={() => setSelectedCategory(category)}
              color={selectedCategory === category ? "primary" : "default"}
              variant={selectedCategory === category ? "filled" : "outlined"}
              sx={{
                bgcolor: selectedCategory === category ? undefined : "background.paper",
                fontWeight: selectedCategory === category ? 700 : 500,
              }}
            />
          ))}
        </Stack>

        <Grid container spacing={2.5}>
          {filteredItems.map((item) => (
            <Grid item key={item.id} xs={12} sm={6} lg={4}>
              <Card
                elevation={0}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  height: "100%",
                  overflow: "hidden",
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 3,
                  bgcolor: "background.paper",
                  boxShadow: "0 4px 16px rgba(0,0,0,.06)",
                  transition: "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    borderColor: "primary.main",
                    boxShadow: "0 18px 36px rgba(0,0,0,.14)",
                  },
                  "&:focus-within": {
                    outline: "3px solid",
                    outlineColor: "primary.main",
                    outlineOffset: 3,
                  },
                  "@media (prefers-reduced-motion: reduce)": {
                    transition: "none",
                    "&:hover": { transform: "none" },
                  },
                }}
              >
                <CardActionArea
                  component={RouterLink}
                  to={item.id === 2 ? "/courses/data-structures-and-algorithms" : "/underconstruction"}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    height: "100%",
                  }}
                >
                  <CardMedia
                    component="img"
                    image={item.image}
                    alt={item.biggerText}
                    sx={{
                      height: { xs: 190, sm: 205 },
                      width: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <CardContent
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                      width: "100%",
                      p: 2.5,
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      spacing={1}
                    >
                      <Chip
                        label={item.category}
                        size="small"
                        sx={{
                          color: "primary.main",
                          bgcolor: "action.hover",
                          fontWeight: 700,
                        }}
                      />
                      <Chip
                        icon={<PaidRoundedIcon />}
                        label={item.coins + " coins"}
                        size="small"
                        variant="outlined"
                        sx={{
                          color: "text.secondary",
                          borderColor: "divider",
                          "& .MuiChip-icon": { color: "#d28b00" },
                        }}
                      />
                    </Stack>
                    <Typography
                      component="h3"
                      variant="h6"
                      sx={{ mt: 1.7, fontWeight: 750, lineHeight: 1.25 }}
                    >
                      {item.biggerText}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.8, lineHeight: 1.6 }}
                    >
                      {item.smallerText}
                    </Typography>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      sx={{ mt: "auto", pt: 2.5, color: "primary.main" }}
                    >
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        Explore path
                      </Typography>
                      <ArrowForwardRoundedIcon fontSize="small" />
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
          {filteredItems.length === 0 && (
            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 5 },
                  textAlign: "center",
                  border: "1px dashed",
                  borderColor: "divider",
                  borderRadius: 3,
                  bgcolor: "background.paper",
                }}
              >
                <SearchRoundedIcon sx={{ color: "text.secondary", fontSize: 36 }} />
                <Typography variant="h6" sx={{ mt: 1, fontWeight: 700 }}>
                  No paths match your search
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                  Try another keyword or reset your filters.
                </Typography>
                <Button
                  sx={{ mt: 2 }}
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All paths");
                  }}
                >
                  Show all paths
                </Button>
              </Paper>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
}

export default Explore;
