import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        px: 2,
        py: 8,
        gap: 2,
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: "5rem", sm: "7rem" },
          fontWeight: 800,
          lineHeight: 1,
          color: "#fff",
        }}
      >
        404
      </Typography>
      <Typography variant="h5" sx={{ fontWeight: 600, color: "#fff" }}>
        Page Not Found
      </Typography>
      <Typography
        variant="body1"
        sx={{ maxWidth: 420, color: "rgba(255, 255, 255, 0.7)" }}
      >
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </Typography>
      <Button
        variant="contained"
        onClick={() => navigate("/")}
        sx={{ mt: 1, px: 4, py: 1.2, textTransform: "none" }}
      >
        Back to Home
      </Button>
    </Box>
  );
};
