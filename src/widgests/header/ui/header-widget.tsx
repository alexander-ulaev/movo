import LocationOnIcon from "@mui/icons-material/LocationOn";
import { AppBar, Box, Typography } from "@mui/material";

export const Header = () => {
  return (
    <AppBar position="static">
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          px: 2,
          py: 1.5,
          gap: 1,
        }}
      >
        <LocationOnIcon
          sx={{
            fontSize: "1.8rem",
            color: "#2563eb",
          }}
        />
        <Typography
          variant="h5"
          noWrap
          component="a"
          href="/"
          sx={{
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#1e293b",
            textDecoration: "none",
            background: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          MOVO
        </Typography>
      </Box>
    </AppBar>
  );
};
