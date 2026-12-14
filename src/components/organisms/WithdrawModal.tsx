import {
  Box,
  Button,
  Dialog,
  IconButton,
  InputBase,
  Typography,
} from "@mui/material";

interface WithdrawModalProps {
  open: boolean;
  onClose: () => void;
}

export const WithdrawModal = ({ open, onClose }: WithdrawModalProps) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(15, 20, 28, 0.65)",
            backdropFilter: "blur(6px)",
          },
        },
        paper: {
          sx: {
            bgcolor: "#364153",
            borderRadius: { xs: "16px", sm: "20px" },
            backgroundImage: "none",
            m: { xs: 2, sm: 4 },
            p: { xs: "20px", sm: "28px" },
            width: "100%",
            maxWidth: "460px",
            boxShadow: "0px 10px 40px rgba(0, 0, 0, 0.4)",
          },
        },
      }}
    >
      {/* ردیف بالا: تیتر Withdraw و دکمه بستن */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: { xs: "18px", sm: "24px" },
        }}
      >
        <Typography
          sx={{
            color: "white",
            fontSize: { xs: "18px", sm: "20px" },
            fontWeight: 700,
          }}
        >
          Withdraw
        </Typography>

        <IconButton onClick={onClose} sx={{ color: "#ABABAB", p: 0.5 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </IconButton>
      </Box>

      {/* برچسب بالای اینپوت */}
      <Typography
        sx={{
          color: "#ABABAB",
          fontSize: { xs: "13px", sm: "14px" },
          fontWeight: 500,
          mb: "10px",
        }}
      >
        Your Wallet Address (Tether TRC20)
      </Typography>

      {/* فیلد وارد کردن آدرس */}
      <InputBase
        fullWidth
        placeholder="Address"
        sx={{
          bgcolor: "#242C39",
          borderRadius: "10px",
          height: "48px",
          px: "16px",
          color: "white",
          fontSize: "14px",
          mb: "20px",
          "& input::placeholder": {
            color: "#ABABAB",
            opacity: 1,
          },
        }}
      />

      {/* دکمه Confirm */}
      <Button
        fullWidth
        onClick={onClose}
        sx={{
          bgcolor: "#238E8E",
          "&:hover": { bgcolor: "#1D7878" },
          color: "white",
          textTransform: "none",
          fontSize: { xs: "15px", sm: "16px" },
          fontWeight: 700,
          height: "48px",
          borderRadius: "10px",
        }}
      >
        Confirm
      </Button>
    </Dialog>
  );
};
