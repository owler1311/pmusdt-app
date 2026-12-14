import { Box, Paper, TextField, Typography } from "@mui/material";

interface CurrencyBoxProps {
  label: string;
  amount: string;
  onAmountChange?: (value: string) => void;
  currencyName: string;
  currencyLogo: string;
  min: number;
  max: number;
  readOnly?: boolean;
}

export const CurrencyBox = ({
  label,
  amount,
  onAmountChange,
  currencyName,
  currencyLogo,
  min,
  max,
  readOnly = false,
}: CurrencyBoxProps) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.25, sm: 3.5 },
        borderRadius: { xs: "20px", sm: "30px" },
        bgcolor: "#2A3342",
      }}
    >
      {/* تیتر From : یا To : */}
      <Typography variant="body2" sx={{ mb: 1.5, color: "#ABABAB" }}>
        {label} :
      </Typography>

      {/* کادر تیره شامل اینپوت عدد و اسم ارز */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "560px",
          display: "flex",
          alignItems: "center",
          bgcolor: "#242C39",
          borderRadius: 2,
          px: { xs: 1.5, sm: 2 },
          py: { xs: 0.75, sm: 1 },
        }}
      >
        <TextField
          fullWidth
          variant="standard"
          type="number"
          value={amount}
          onChange={(e) => onAmountChange?.(e.target.value)}
          slotProps={{
            input: {
              disableUnderline: true,
              readOnly,
            },
          }}
          sx={{
            minWidth: 0,
            "& input": {
              color: "#FFFFFF",
              fontSize: { xs: "0.95rem", sm: "1rem" },
              fontWeight: 600,
              py: 1,
            },
            "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
              {
                WebkitAppearance: "none",
                margin: 0,
              },
          }}
        />

        {/* خط جداکننده عمودی */}
        <Box
          sx={{
            width: "1px",
            height: 28,
            bgcolor: "#374151",
            mx: { xs: 1.25, sm: 2 },
            flexShrink: 0,
          }}
        />

        {/* آیکون و نام ارز */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 1.5 },
            minWidth: { xs: "auto", sm: 145 },
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src={currencyLogo}
            alt={currencyName}
            sx={{
              width: { xs: 22, sm: 28 },
              height: { xs: 22, sm: 28 },
              borderRadius: "50%",
              objectFit: "contain",
              flexShrink: 0,
            }}
          />
          <Typography
            variant="body2"
            sx={{
              color: "#ABABAB",
              fontSize: { xs: "0.78rem", sm: "0.875rem" },
              whiteSpace: "nowrap",
            }}
          >
            {currencyName}
          </Typography>
        </Box>
      </Box>

      {/* متن Min و Max پایین کادر */}
      <Box
        sx={{
          display: "flex",
          gap: { xs: 2, sm: 3 },
          mt: { xs: 1.25, sm: 1.5 },
        }}
      >
        <Typography variant="caption" sx={{ color: "#ABABAB" }}>
          Min : ${min}
        </Typography>
        <Typography variant="caption" sx={{ color: "#ABABAB" }}>
          Max: ${max}
        </Typography>
      </Box>
    </Paper>
  );
};
