import React, { useEffect, useMemo, useState } from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import getCuteAvatar from "../Config/getCuteAvatar";

const UserAvatar = ({
  userName,
  src,
  alt,
  size = 40,
  component,
  to,
  onClick,
  sx,
  ...avatarProps
}) => {
  const fallbackSrc = useMemo(() => getCuteAvatar(userName), [userName]);
  const [imageSrc, setImageSrc] = useState(src || fallbackSrc);
  const clickable = Boolean(onClick || to || component);
  const Root = component || (onClick ? "button" : "span");

  useEffect(() => {
    setImageSrc(src || fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <Box
      component={Root}
      to={to}
      type={!component && onClick ? "button" : undefined}
      onClick={onClick}
      aria-label={clickable ? alt || "Open " + (userName || "user") + " profile" : undefined}
      sx={[
        {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          boxSizing: "border-box",
          width: size,
          height: size,
          p: { xs: 0.2 },
          border: 0,
          borderRadius: "50%",
          background: (theme) =>
            theme.palette.mode === "dark"
              ? "linear-gradient(135deg, #8a80ff, #55d6c2)"
              : "linear-gradient(135deg, #514fe0, #12a89b)",
          boxShadow: "0 3px 10px rgba(29, 45, 94, .18)",
          color: "inherit",
          textDecoration: "none",
          cursor: clickable ? "pointer" : "default",
          transition: "transform .18s ease, box-shadow .18s ease",
          "&:hover": {
            transform: "scale(1.08) rotate(2deg)",
            boxShadow: "0 7px 18px rgba(41, 55, 123, .28)",
          },
          "&:focus-visible": {
            outline: "3px solid",
            outlineColor: "primary.main",
            outlineOffset: 3,
          },
          "@media (prefers-reduced-motion: reduce)": {
            transition: "none",
            "&:hover": { transform: "none" },
          },
          ...(!component && onClick
            ? { backgroundColor: "transparent", p: 0, cursor: "pointer" }
            : {}),
        },
        sx,
      ]}
    >
      <Avatar
        alt={alt || userName || "CodeRoutine member"}
        src={imageSrc || undefined}
        onError={() => setImageSrc((current) => (current === fallbackSrc ? "" : fallbackSrc))}
        sx={{
          width: "100%",
          height: "100%",
          border: "2px solid",
          borderColor: "background.paper",
          boxSizing: "border-box",
          bgcolor: "action.hover",
          fontWeight: 800,
        }}
        {...avatarProps}
      >
        {String(userName || "?").trim().charAt(0).toUpperCase()}
      </Avatar>
    </Box>
  );
};

export default UserAvatar;
