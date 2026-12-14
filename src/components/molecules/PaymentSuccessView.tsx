import { useState } from "react";
import { Box, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";

interface PaymentSuccessViewProps {
  isUsdtToPm: boolean;
  amount: string;
  fromCurrencyName: string;
  eVoucher: string;
  activationCode: string;
  walletAddress: string;
  txId: string;
  paidAt: string;
}

export const PaymentSuccessView = ({
  isUsdtToPm,
  amount,
  fromCurrencyName,
  eVoucher,
  activationCode,
  walletAddress,
  txId,
  paidAt,
}: PaymentSuccessViewProps) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const rows = isUsdtToPm
    ? [
        { label: "E- Voucher :", value: eVoucher, copyable: true },
        { label: "Activation Code :", value: activationCode, copyable: true },
        {
          label: "Amount :",
          value: `${amount} ${fromCurrencyName}`,
          copyable: false,
        },
        { label: "Time & Date :", value: paidAt, copyable: false },
      ]
    : [
        { label: "Address :", value: walletAddress, copyable: true },
        { label: "Amount :", value: `${amount} USDT`, copyable: false },
        { label: "Time & Date :", value: paidAt, copyable: false },
        { label: "Tx Id :", value: txId, copyable: true },
      ];

  return (
    <Box sx={{ pt: 1 }}>
      {/* تیتر و تیک سبز موفقیت مطابق فیگما */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: { xs: 0.75, sm: 1 },
          mb: 1.5,
        }}
      >
        <CheckIcon
          sx={{
            color: "#40A578",
            fontSize: { xs: 22, sm: 26 },
            strokeWidth: 2,
          }}
        />
        <Typography
          sx={{
            color: "#40A578",
            fontWeight: 700,
            fontSize: { xs: "1.05rem", sm: "1.2rem" },
          }}
        >
          Payment Success !
        </Typography>
      </Box>

      {/* متن توضیح تراکنش */}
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
        The Transaction Was Successfully Completed And The Amount Of {amount}{" "}
        {isUsdtToPm ? fromCurrencyName : "Tether"} Was Deposited To This Address
      </Typography>

      {/* ردیف‌های اطلاعات */}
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
              onClick={() => row.copyable && handleCopy(row.label, row.value)}
              title={row.copyable ? "Click to copy" : undefined}
              sx={{
                flex: 1,
                width: "100%",
                bgcolor: "#1E2534",
                borderRadius: 2,
                px: { xs: 2, sm: 2.5 },
                py: { xs: 1.4, sm: 1.7 },
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                cursor: row.copyable ? "pointer" : "default",
                WebkitTapHighlightColor: "transparent",
                transition: "background-color 0.2s",
                "&:hover, &:active": row.copyable
                  ? { bgcolor: "#232B3D" }
                  : undefined,
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: "#FFFFFF",
                  fontWeight: 600,
                  fontSize: { xs: "0.8rem", sm: "0.875rem" },
                  fontFamily: row.copyable ? "monospace" : "inherit",
                  letterSpacing: row.copyable ? "0.5px" : "normal",
                  wordBreak: "break-all",
                }}
              >
                {row.value}
              </Typography>

              {copiedField === row.label && (
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    color: "#40A578",
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  Copied!
                </Typography>
              )}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
