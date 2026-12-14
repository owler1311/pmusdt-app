import { Box, Typography } from "@mui/material";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";

interface PaymentWaitingViewProps {
  amount: string;
  walletAddress: string;
}

export const PaymentWaitingView = ({
  amount,
  walletAddress,
}: PaymentWaitingViewProps) => {
  const rows = [
    { label: "Address :", value: walletAddress },
    { label: "Amount :", value: `${amount} USDT` },
  ];

  return (
    <Box sx={{ pt: 1 }}>
      {/* تیتر و آیکون نارنجی Waiting مطابق فیگما */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: { xs: 0.75, sm: 1 },
          mb: 1.5,
        }}
      >
        <HourglassEmptyIcon
          sx={{ color: "#F59E0B", fontSize: { xs: 22, sm: 24 } }}
        />
        <Typography
          sx={{
            color: "#F59E0B",
            fontWeight: 700,
            fontSize: { xs: "1.05rem", sm: "1.2rem" },
          }}
        >
          Waiting ...
        </Typography>
      </Box>

      {/* متن توضیح انتظار */}
      <Typography
        variant="body2"
        sx={{
          color: "#D1D5DB",
          textAlign: "center",
          fontSize: { xs: "0.82rem", sm: "0.875rem" },
          mb: { xs: 3, sm: 4 },
          lineHeight: 1.7,
        }}
      >
        Your Payment Was Successful And We Will Soon Pay The Amount Of {amount}{" "}
        Tether To This Address:
      </Typography>

      {/* ردیف‌های Address و Amount */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          maxWidth: 680,
          mx: "auto",
        }}
      >
        {rows.map((row) => (
          <Box
            key={row.label}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
              gap: { xs: 0.75, sm: 3 },
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: "#ABABAB",
                minWidth: { xs: "auto", sm: 140 },
                fontSize: { xs: "0.82rem", sm: "0.875rem" },
                fontWeight: 500,
              }}
            >
              {row.label}
            </Typography>

            <Box
              sx={{
                flex: 1,
                width: "100%",
                bgcolor: "#1E2534",
                borderRadius: 2,
                px: { xs: 2, sm: 2.5 },
                py: { xs: 1.4, sm: 1.7 },
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: "#FFFFFF",
                  fontWeight: 600,
                  fontSize: { xs: "0.8rem", sm: "0.875rem" },
                  fontFamily: "monospace",
                  wordBreak: "break-all",
                }}
              >
                {row.value}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
