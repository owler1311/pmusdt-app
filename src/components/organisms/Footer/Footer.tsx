import { Box, Container, Divider, Typography } from "@mui/material";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ width: "100%", mt: "auto", py: 3 }}>
      <Container maxWidth="lg">
        <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", mb: 3 }} />
        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            color: "#ABABAB",
            fontSize: "0.875rem",
          }}
        >
          Copyright © {currentYear} PMUSDT.COM. All Rights Reserved.
        </Typography>
      </Container>
    </Box>
  );
};
