import React from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { Link as RouterLink } from "react-router-dom";

const orders = [
  {
    id: "1234",
    item: "LeetCode T-Shirt",
    placed: "June 10, 2024 12:36 PM",
    status: "Pending",
  },
  {
    id: "1235",
    item: "LeetCode Bag",
    placed: "Feb 3, 2024 12:36 PM",
    status: "Completed",
  },
];

const getStatusProps = (status) =>
  status === "Completed"
    ? { color: "success", icon: <CheckCircleRoundedIcon fontSize="small" /> }
    : { color: "warning", icon: <PendingActionsRoundedIcon fontSize="small" /> };

const Orders = () => {
  const [selectedOrder, setSelectedOrder] = React.useState(null);
  const completedCount = orders.filter((order) => order.status === "Completed").length;
  const pendingCount = orders.filter((order) => order.status === "Pending").length;

  React.useEffect(() => {
    document.title = "CodeRoutine | Orders";
  }, []);

  const renderStatus = (status) => {
    const props = getStatusProps(status);
    return (
      <Chip
        icon={props.icon}
        label={status}
        color={props.color}
        size="small"
        sx={{ fontWeight: 700, "& .MuiChip-icon": { ml: 0.75 } }}
      />
    );
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100%",
        py: { xs: 3, sm: 4, md: 6 },
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            position: "relative",
            overflow: "hidden",
            mb: { xs: 3, md: 4 },
            p: { xs: 2.5, sm: 3.5, md: 4.5 },
            borderRadius: { xs: 3, md: 4 },
            color: "#fff",
            background: "linear-gradient(120deg, #17213b 0%, #31527d 58%, #416e7c 100%)",
            "&::after": {
              content: '""',
              position: "absolute",
              width: { xs: 180, md: 280 },
              height: { xs: 180, md: 280 },
              right: { xs: -90, md: 20 },
              top: { xs: -120, md: -180 },
              border: "1px solid rgba(255,255,255,.17)",
              borderRadius: "50%",
              boxShadow: "0 0 0 34px rgba(255,255,255,.035), 0 0 0 68px rgba(255,255,255,.025)",
              pointerEvents: "none",
            },
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "stretch", sm: "center" }}
            justifyContent="space-between"
            spacing={2.5}
            sx={{ position: "relative", zIndex: 1 }}
          >
            <Box sx={{ maxWidth: 620 }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1.5, color: "#d5e4ff" }}>
                <ReceiptLongRoundedIcon fontSize="small" />
                <Typography variant="overline" sx={{ fontWeight: 800, letterSpacing: ".13em" }}>
                  YOUR ACCOUNT
                </Typography>
              </Stack>
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: "2rem", sm: "2.6rem", md: "3rem" },
                  lineHeight: 1.08,
                  fontWeight: 850,
                  letterSpacing: "-.045em",
                }}
              >
                Order history
              </Typography>
              <Typography sx={{ mt: 1.25, maxWidth: 540, color: "rgba(255,255,255,.76)", lineHeight: 1.65 }}>
                Keep track of your store orders and check the latest status at a glance.
              </Typography>
            </Box>
            <Button
              component={RouterLink}
              to="/store/redeem"
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                alignSelf: { xs: "stretch", sm: "center" },
                minHeight: 48,
                px: 2.25,
                color: "#18243a",
                bgcolor: "#d7f58b",
                borderRadius: 2.5,
                fontWeight: 800,
                "&:hover": { bgcolor: "#e2ffa0" },
              }}
            >
              Browse rewards
            </Button>
          </Stack>
        </Paper>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" },
            gap: 1.5,
            mb: { xs: 3, md: 4 },
          }}
        >
          {[
            { label: "Total orders", value: orders.length, icon: <Inventory2OutlinedIcon />, color: "primary.main" },
            { label: "Completed", value: completedCount, icon: <CheckCircleRoundedIcon />, color: "success.main" },
            { label: "In progress", value: pendingCount, icon: <AccessTimeRoundedIcon />, color: "warning.main" },
          ].map((stat) => (
            <Paper
              key={stat.label}
              elevation={0}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                p: { xs: 1.75, sm: 2.25 },
                border: 1,
                borderColor: "divider",
                borderRadius: 3,
                bgcolor: "background.paper",
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                  width: 44,
                  height: 44,
                  borderRadius: 2.5,
                  color: stat.color,
                  bgcolor: "action.hover",
                }}
              >
                {stat.icon}
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                <Typography sx={{ mt: 0.15, fontSize: "1.45rem", lineHeight: 1.1, fontWeight: 850 }}>
                  {stat.value}
                </Typography>
              </Box>
            </Paper>
          ))}
        </Box>

        <Paper elevation={0} sx={{ overflow: "hidden", border: 1, borderColor: "divider", borderRadius: 3, bgcolor: "background.paper" }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
            spacing={0.5}
            sx={{ p: { xs: 2, sm: 2.5 } }}
          >
            <Box>
              <Typography component="h2" sx={{ fontSize: { xs: "1.15rem", sm: "1.3rem" }, fontWeight: 800 }}>
                Recent orders
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35 }}>
                Select an order to view its details.
              </Typography>
            </Box>
            <Chip label={orders.length + (orders.length === 1 ? " order" : " orders")} variant="outlined" size="small" />
          </Stack>
          <Divider />

          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <TableContainer sx={{ overflowX: "auto" }}>
              <Table aria-label="Your orders" sx={{ minWidth: 650 }}>
                <TableHead>
                  <TableRow sx={{ "& th": { py: 1.5, color: "text.secondary", fontSize: ".75rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: ".06em", borderBottomColor: "divider" } }}>
                    <TableCell>Order</TableCell>
                    <TableCell>Item</TableCell>
                    <TableCell>Placed</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Details</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id} hover sx={{ "&:last-child td": { borderBottom: 0 } }}>
                      <TableCell sx={{ color: "text.secondary", fontWeight: 700 }}>#{order.id}</TableCell>
                      <TableCell sx={{ fontWeight: 750 }}>{order.item}</TableCell>
                      <TableCell sx={{ color: "text.secondary" }}>{order.placed}</TableCell>
                      <TableCell>{renderStatus(order.status)}</TableCell>
                      <TableCell align="right">
                        <Button size="small" onClick={() => setSelectedOrder(order)} endIcon={<ArrowForwardRoundedIcon />}>
                          View details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <Stack spacing={1.25} sx={{ display: { xs: "flex", md: "none" }, p: { xs: 1.5, sm: 2 } }}>
            {orders.map((order) => (
              <Paper
                key={order.id}
                elevation={0}
                sx={{ p: 2, border: 1, borderColor: "divider", borderRadius: 2.5, bgcolor: "background.default" }}
              >
                <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={1.5}>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 750 }}>ORDER #{order.id}</Typography>
                    <Typography sx={{ mt: 0.45, fontWeight: 800, overflowWrap: "anywhere" }}>{order.item}</Typography>
                  </Box>
                  {renderStatus(order.status)}
                </Stack>
                <Stack direction={{ xs: "column", sm: "row" }} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" spacing={1.25} sx={{ mt: 1.75 }}>
                  <Typography variant="body2" color="text.secondary">{order.placed}</Typography>
                  <Button size="small" onClick={() => setSelectedOrder(order)} endIcon={<ArrowForwardRoundedIcon />} sx={{ alignSelf: { xs: "flex-end", sm: "center" }, mr: -1 }}>
                    View details
                  </Button>
                </Stack>
              </Paper>
            ))}
          </Stack>
        </Paper>
      </Container>

      <Dialog
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        fullWidth
        maxWidth="xs"
        aria-labelledby="order-details-title"
        PaperProps={{ sx: { borderRadius: { xs: 3, sm: 4 }, bgcolor: "background.paper" } }}
      >
        {selectedOrder && (
          <>
            <DialogTitle id="order-details-title" sx={{ pr: 6, fontWeight: 850 }}>
              Order details
              <IconButton
                aria-label="Close order details"
                onClick={() => setSelectedOrder(null)}
                sx={{ position: "absolute", top: 10, right: 10 }}
              >
                <CloseRoundedIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Item</Typography>
                  <Typography sx={{ mt: 0.4, fontWeight: 800 }}>{selectedOrder.item}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Order number</Typography>
                  <Typography sx={{ mt: 0.4, fontWeight: 750 }}>#{selectedOrder.id}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Placed</Typography>
                  <Typography sx={{ mt: 0.4, fontWeight: 650 }}>{selectedOrder.placed}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.75 }}>Status</Typography>
                  {renderStatus(selectedOrder.status)}
                </Box>
              </Stack>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Orders;
