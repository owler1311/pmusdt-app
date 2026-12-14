import { useState } from "react";
import { Box, Button, IconButton } from "@mui/material";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import { ExchangeStepper } from "../components/molecules/ExchangeStepper";
import { CurrencyBox } from "../components/molecules/CurrencyBox";
import { ConfirmStep } from "../components/molecules/ConfirmStep";
import { CompleteStep } from "../components/molecules/CompleteStep";
import usdtLogo from "../assets/usdt-logo.svg";
import pmLogo from "../assets/pm-logo.svg";

export const ExchangePage = () => {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);
  const [amount, setAmount] = useState("1000");
  const [isUsdtToPm, setIsUsdtToPm] = useState(true);

  const fromCurrency = isUsdtToPm
    ? { name: "USDT(TRC20)", logo: usdtLogo }
    : { name: "Perfect Money", logo: pmLogo };

  const toCurrency = isUsdtToPm
    ? { name: "Perfect Money", logo: pmLogo }
    : { name: "USDT(TRC20)", logo: usdtLogo };

  const handleSwap = () => {
    setIsUsdtToPm((prev) => !prev);
  };

  const handleExchange = () => {
    setActiveStep(2);
  };

  return (
    <Box sx={{ flex: 1, py: { xs: 3, sm: 6 }, px: 2 }}>
      <ExchangeStepper activeStep={activeStep} />

      {activeStep === 1 && (
        <Box sx={{ width: "100%", maxWidth: 560, mx: "auto" }}>
          <CurrencyBox
            label="From"
            amount={amount}
            onAmountChange={setAmount}
            currencyName={fromCurrency.name}
            currencyLogo={fromCurrency.logo}
            min={100}
            max={4832}
          />

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              my: -2,
              position: "relative",
              zIndex: 2,
            }}
          >
            <IconButton
              onClick={handleSwap}
              sx={{
                width: { xs: 46, sm: 52 },
                height: { xs: 46, sm: 52 },
                bgcolor: "#242C39",
                color: "#ABABAB",
                border: "4px solid #242C39",
                "&:hover": {
                  bgcolor: "#1E2534",
                  color: "#FFFFFF",
                },
              }}
            >
              <SwapVertIcon />
            </IconButton>
          </Box>

          <CurrencyBox
            label="To"
            amount={amount}
            currencyName={toCurrency.name}
            currencyLogo={toCurrency.logo}
            min={100}
            max={4832}
            readOnly
          />

          <Button
            fullWidth
            variant="contained"
            onClick={handleExchange}
            sx={{
              width: "100%",
              maxWidth: 560,
              height: { xs: "52px", sm: "60px" },
              mt: { xs: 3, sm: 4 },
              lineHeight: 1,
              borderRadius: 2,
              fontWeight: 700,
              fontSize: { xs: "0.95rem", sm: "1rem" },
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
            Make Exchange
          </Button>
        </Box>
      )}

      {activeStep === 2 && (
        <ConfirmStep
          amount={amount}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          onConfirm={() => setActiveStep(3)}
        />
      )}

      {activeStep === 3 && (
        <CompleteStep
          amount={amount}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          isUsdtToPm={isUsdtToPm}
        />
      )}
    </Box>
  );
};
