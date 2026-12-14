import { Box, Button, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface PaymentUnsuccessViewProps {
  onRetry: () => void;
}

export const PaymentUnsuccessView = ({
  onRetry,
}: PaymentUnsuccessViewProps) => {
  return (
    <Box
      sx={{
        pt: 2,
        pb: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {/* تیتر و آیکون ضربدر قرمز مطابق فیگما */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: { xs: 0.75, sm: 1 },
          mb: 1.5,
        }}
      >
        <CloseIcon
          sx={{
            color: "#F66066",
            fontSize: { xs: 22, sm: 26 },
            flexShrink: 0,
          }}
        />
        <Typography
          sx={{
            color: "#F66066",
            fontWeight: 700,
            fontSize: { xs: "0.98rem", sm: "1.2rem" },
          }}
        >
          Your Payment Time Has Expired !
        </Typography>
      </Box>

      {/* زیرتیتر مطابق فیگما */}
      <Typography
        variant="body2"
        sx={{
          color: "#ABABAB",
          fontSize: { xs: "0.82rem", sm: "0.875rem" },
          lineHeight: 1.8,
          mb: { xs: 3, sm: 4 },
        }}
      >
        Please Complete The Payment Process Again
      </Typography>

      {/* دکمه Try Again مطابق فیگما */}
      <Button
        onClick={onRetry}
        variant="contained"
        sx={{
          width: { xs: "100%", sm: "auto" },
          maxWidth: { xs: 280, sm: "none" },
          px: 4.5,
          py: { xs: 1.3, sm: 1.4 },
          borderRadius: 2,
          fontWeight: 700,
          fontSize: { xs: "0.9rem", sm: "0.95rem" },
          textTransform: "none",
          bgcolor: "#1D8D94",
          color: "#FFFFFF",
          boxShadow: "0px 0px 20px rgba(29, 141, 148, 0.55)",
          "&:hover": {
            bgcolor: "#187a80",
            boxShadow: "0px 0px 25px rgba(29, 141, 148, 0.7)",
          },
        }}
      >
        Try Again
      </Button>
    </Box>
  );
};
