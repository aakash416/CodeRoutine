import React, { useEffect, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import OfflineBoltRoundedIcon from "@mui/icons-material/OfflineBoltRounded";
import QuestionAnswerRoundedIcon from "@mui/icons-material/QuestionAnswerRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import SupportAgentRoundedIcon from "@mui/icons-material/SupportAgentRounded";
import { Link as RouterLink } from "react-router-dom";

const premiumFeatures = [
  {
    icon: <AccessTimeRoundedIcon />,
    title: "Unlimited access",
    detail: "Access the full learning library.",
  },
  {
    icon: <StarRoundedIcon />,
    title: "Exclusive content",
    detail: "Explore content marked for premium members.",
  },
  {
    icon: <SupportAgentRoundedIcon />,
    title: "Priority support",
    detail: "Get priority customer support.",
  },
  {
    icon: <ShieldRoundedIcon />,
    title: "Ad-free experience",
    detail: "Learn without ads.",
  },
  {
    icon: <OfflineBoltRoundedIcon />,
    title: "Offline access",
    detail: "Download content to watch offline.",
  },
  {
    icon: <QuestionAnswerRoundedIcon />,
    title: "Monthly Q&A",
    detail: "Join monthly Q&A sessions with experts.",
  },
];

const plans = [
  {
    name: "Basic",
    price: "₹11",
    description: "Includes basic features and support.",
    accent: "#5973d2",
    icon: <CheckCircleRoundedIcon />,
  },
  {
    name: "Premium",
    price: "₹21",
    description: "Includes all features and priority support.",
    accent: "#a16fc4",
    icon: <StarRoundedIcon />,
  },
];

const faqs = [
  {
    question: "Can I subscribe from this page?",
    answer:
      "The plans and prices are shown for preview, but subscription checkout is not connected in the app yet.",
  },
  {
    question: "Can I use reward coins for Premium?",
    answer:
      "A 30-day Premium reward appears in the rewards catalog. The redemption checkout is not connected yet.",
  },
  {
    question: "Where can I explore learning content?",
    answer:
      "Browse the course catalog or open the problem library to start practicing.",
  },
];

const Premium = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    document.title = "CodeRoutine | Premium";
  }, []);

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        pb: { xs: 6, md: 10 },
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
            p: { xs: 3, sm: 4, md: 6 },
            borderRadius: { xs: 4, md: 5 },
            color: "#fff",
            background:
              "linear-gradient(120deg, #17213b 0%, #364779 55%, #805f9c 100%)",
            boxShadow: "0 24px 56px rgba(34, 39, 80, .2)",
            "&::after": {
              content: '""',
              position: "absolute",
              width: { xs: 190, md: 340 },
              height: { xs: 190, md: 340 },
              right: { xs: -100, md: 10 },
              top: { xs: -120, md: -190 },
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,.18)",
              boxShadow:
                "0 0 0 38px rgba(255,255,255,.035), 0 0 0 78px rgba(255,255,255,.025)",
              pointerEvents: "none",
            },
          }}
        >
          <Box sx={{ position: "relative", zIndex: 1, maxWidth: 760 }}>
            <Chip
              icon={<StarRoundedIcon sx={{ color: "inherit !important" }} />}
              label="CodeRoutine Premium"
              sx={{
                mb: 2,
                color: "#f1e1ff",
                bgcolor: "rgba(255,255,255,.1)",
                border: "1px solid rgba(255,255,255,.16)",
                fontWeight: 700,
              }}
            />
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: "2.3rem", sm: "3rem", md: "3.65rem" },
                lineHeight: 1.04,
                letterSpacing: "-.05em",
                fontWeight: 850,
              }}
            >
              Make room for
              <Box component="span" sx={{ color: "#dfc0ff" }}> your next level.</Box>
            </Typography>
            <Typography
              sx={{
                mt: 1.75,
                maxWidth: 620,
                color: "rgba(255,255,255,.76)",
                lineHeight: 1.7,
                fontSize: { xs: ".98rem", sm: "1.06rem" },
              }}
            >
              Compare the current membership options and see what’s included
              before choosing the learning experience that fits you.
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} sx={{ mt: 3 }}>
              <Button
                href="#plans"
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  minHeight: 46,
                  px: 2.25,
                  color: "#332247",
                  bgcolor: "#fff",
                  borderRadius: 2.5,
                  fontWeight: 800,
                  "&:hover": { bgcolor: "#f4eaff" },
                }}
              >
                Compare plans
              </Button>
              <Button
                component={RouterLink}
                to="/courses"
                variant="outlined"
                endIcon={<ArrowForwardRoundedIcon />}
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
                Explore courses
              </Button>
            </Stack>
          </Box>
        </Paper>

        <Box id="plans" sx={{ mt: { xs: 4, md: 6 }, scrollMarginTop: 24 }}>
          <Box sx={{ mb: 2.5 }}>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: "1.7rem", sm: "2.1rem" },
                fontWeight: 850,
                letterSpacing: "-.035em",
              }}
            >
              Choose your plan
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              Monthly prices shown as listed in the current app.
            </Typography>
          </Box>

          <Grid container spacing={2.25} justifyContent="center">
            {plans.map((plan) => {
              const isPremium = plan.name === "Premium";
              return (
                <Grid item xs={12} md={6} key={plan.name}>
                  <Paper
                    elevation={0}
                    sx={{
                      position: "relative",
                      height: "100%",
                      p: { xs: 2.5, sm: 3.5 },
                      overflow: "hidden",
                      border: 1,
                      borderColor: isPremium ? "primary.main" : "divider",
                      borderRadius: 4,
                      bgcolor: "background.paper",
                      boxShadow: isPremium
                        ? "0 18px 42px rgba(90, 73, 147, .13)"
                        : "none",
                    }}
                  >
                    {isPremium && (
                      <Chip
                        label="Full feature set"
                        size="small"
                        color="primary"
                        sx={{ position: "absolute", top: 18, right: 18, fontWeight: 750 }}
                      />
                    )}
                    <Stack direction="row" alignItems="center" spacing={1.25}>
                      <Box
                        sx={{
                          display: "grid",
                          placeItems: "center",
                          width: 44,
                          height: 44,
                          borderRadius: 2.5,
                          color: plan.accent,
                          bgcolor: "action.hover",
                        }}
                      >
                        {plan.icon}
                      </Box>
                      <Typography component="h3" variant="h5" sx={{ fontWeight: 850 }}>
                        {plan.name}
                      </Typography>
                    </Stack>

                    <Stack direction="row" alignItems="baseline" spacing={0.75} sx={{ mt: 2.5 }}>
                      <Typography
                        sx={{
                          fontSize: { xs: "2.55rem", sm: "3rem" },
                          lineHeight: 1,
                          fontWeight: 850,
                          letterSpacing: "-.05em",
                        }}
                      >
                        {plan.price}
                      </Typography>
                      <Typography color="text.secondary">/ month</Typography>
                    </Stack>
                    <Typography color="text.secondary" sx={{ mt: 1.25, minHeight: "3em" }}>
                      {plan.description}
                    </Typography>

                    {isPremium && (
                      <Box sx={{ mt: 2.5 }}>
                        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 800 }}>
                          Included with Premium
                        </Typography>
                        <Stack spacing={1.1}>
                          {premiumFeatures.map((feature) => (
                            <Stack key={feature.title} direction="row" spacing={1} alignItems="center">
                              <CheckCircleRoundedIcon sx={{ color: "success.main", fontSize: 19 }} />
                              <Typography variant="body2">{feature.title}</Typography>
                            </Stack>
                          ))}
                        </Stack>
                      </Box>
                    )}

                    <Button
                      onClick={() => setSelectedPlan(plan)}
                      fullWidth
                      variant={isPremium ? "contained" : "outlined"}
                      endIcon={<ArrowForwardRoundedIcon />}
                      sx={{
                        mt: isPremium ? 3 : 2.5,
                        minHeight: 46,
                        justifyContent: "space-between",
                        borderRadius: 2.5,
                        fontWeight: 800,
                      }}
                    >
                      Preview {plan.name}
                    </Button>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Box>

        <Box sx={{ mt: { xs: 5, md: 7 } }}>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: "1.55rem", sm: "1.9rem" },
              fontWeight: 850,
              letterSpacing: "-.03em",
            }}
          >
            What Premium includes
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2.5 }}>
            Features listed for the Premium plan.
          </Typography>
          <Grid container spacing={1.5}>
            {premiumFeatures.map((feature) => (
              <Grid item xs={12} sm={6} md={4} key={feature.title}>
                <Paper
                  elevation={0}
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.5,
                    height: "100%",
                    p: 2.25,
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 3,
                    bgcolor: "background.paper",
                  }}
                >
                  <Box
                    sx={{
                      display: "grid",
                      flexShrink: 0,
                      placeItems: "center",
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      color: "primary.main",
                      bgcolor: "action.hover",
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 800 }}>{feature.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4, lineHeight: 1.55 }}>
                      {feature.detail}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ mt: { xs: 5, md: 7 }, maxWidth: 850, mx: "auto" }}>
          <Typography
            component="h2"
            sx={{
              mb: 2,
              fontSize: { xs: "1.55rem", sm: "1.9rem" },
              fontWeight: 850,
              letterSpacing: "-.03em",
            }}
          >
            Frequently asked questions
          </Typography>
          {faqs.map((faq, index) => {
            const faqId = "premium-faq-" + index;
            return (
            <Accordion
              key={faq.question}
              disableGutters
              elevation={0}
              sx={{
                mb: 1,
                border: 1,
                borderColor: "divider",
                borderRadius: "12px !important",
                bgcolor: "background.paper",
                "&::before": { display: "none" },
              }}
            >
              <AccordionSummary
                expandIcon={<ArrowDownwardRoundedIcon />}
                aria-controls={faqId + "-answer"}
                id={faqId + "-question"}
                sx={{ px: { xs: 2, sm: 2.5 }, fontWeight: 750 }}
              >
                <Typography sx={{ fontWeight: 750 }}>{faq.question}</Typography>
              </AccordionSummary>
              <AccordionDetails
                id={faqId + "-answer"}
                sx={{ px: { xs: 2, sm: 2.5 }, pt: 0, color: "text.secondary", lineHeight: 1.7 }}
              >
                {faq.answer}
                {faq.question.includes("learning content") && (
                  <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 1.25 }}>
                    <Button component={RouterLink} to="/courses" size="small" sx={{ textTransform: "none" }}>
                      Courses
                    </Button>
                    <Button component={RouterLink} to="/problems" size="small" sx={{ textTransform: "none" }}>
                      Problems
                    </Button>
                  </Stack>
                )}
                {faq.question.includes("reward coins") && (
                  <Button component={RouterLink} to="/store/redeem" size="small" sx={{ mt: 1, textTransform: "none" }}>
                    View rewards catalog
                  </Button>
                )}
              </AccordionDetails>
            </Accordion>
            );
          })}
        </Box>
      </Container>

      <Dialog
        open={Boolean(selectedPlan)}
        onClose={() => setSelectedPlan(null)}
        fullWidth
        maxWidth="xs"
        aria-labelledby="plan-preview-title"
        PaperProps={{ sx: { borderRadius: { xs: 3, sm: 4 }, bgcolor: "background.paper" } }}
      >
        {selectedPlan && (
          <>
            <DialogTitle id="plan-preview-title" sx={{ fontWeight: 850 }}>
              {selectedPlan.name} plan preview
            </DialogTitle>
            <DialogContent dividers>
              <Typography sx={{ fontSize: "2rem", fontWeight: 850 }}>
                {selectedPlan.price}
                <Typography component="span" color="text.secondary" sx={{ ml: 0.75, fontSize: "1rem", fontWeight: 500 }}>
                  / month
                </Typography>
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                {selectedPlan.description}
              </Typography>
              <Alert severity="info" sx={{ mt: 2 }}>
                Subscription checkout isn’t connected yet. This preview won’t start a subscription or change your account.
              </Alert>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setSelectedPlan(null)} color="inherit">
                Close
              </Button>
              <Button
                component={RouterLink}
                to={selectedPlan.name === "Premium" ? "/store/redeem" : "/courses"}
                variant="contained"
                onClick={() => setSelectedPlan(null)}
              >
                {selectedPlan.name === "Premium" ? "See rewards" : "Explore courses"}
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Premium;
