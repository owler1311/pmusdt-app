import { useState } from "react";
import CheckIcon from "@mui/icons-material/Check";
import {
  Box,
  Button,
  Checkbox,
  Divider,
  Link,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

interface CurrencyInfo {
  name: string;
  logo: string;
}

interface ConfirmStepProps {
  amount: string;
  fromCurrency: CurrencyInfo;
  toCurrency: CurrencyInfo;
  onConfirm: () => void;
}

const CONDITIONS = [
  "Any Change In Exchange Rate On The Binance Exchange Gives Us The Right To Recalculate The Amount Of The Application.",
  "The Rate For Your Application Will Be Fixed After 1 Confirmation Online.",
  "Funds Are Credited After 20 Transaction Confirmations.",
  "We Conduct AML Checks In Accordance With The AML Policy Of The Flashobmen Service.",
  "Fill Out All Fields Of The Form Provided.",
  'Click The "Make An Exchange" Button.',
  "Read The Terms Of Exchange. If You Accept Them, Check The Appropriate Boxes. Pay For The Application According To The Instructions On The Website.",
];

export const ConfirmStep = ({
  amount,
  fromCurrency,
  toCurrency,
  onConfirm,
}: ConfirmStepProps) => {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (!email.trim() || !emailRegex.test(email)) {
      setError("Please Enter A Valid Email");
      return;
    }

    if (!agreed) {
      setError("Please Agree With The AML Policy And User Agreement");
      return;
    }

    onConfirm();
  };

  return (
    <Paper
      elevation={0}
      component="form"
      noValidate
      onSubmit={handleSubmit}
      sx={{
        width: "100%",
        maxWidth: "1140px",
        mx: "auto",
        p: { xs: 2.25, sm: 5 },
        borderRadius: { xs: "20px", sm: "30px" },
        bgcolor: "#2A3342",
      }}
    >
      {/* تیتر بخش فاکتور */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
          fontSize: { xs: "1.1rem", sm: "1.25rem" },
          mb: { xs: 2.25, sm: 3 },
        }}
      >
        Invoice Details :
      </Typography>

      {/* ردیف Send */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
          mb: 2,
        }}
      >
        <Typography
          variant="body2"
          sx={{
            color: "#ABABAB",
            fontSize: { xs: "15px", sm: "20px" },
            fontWeight: 700,
          }}
        >
          Send :
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 1.5 },
          }}
        >
          <Typography
            variant="body1"
            sx={{ fontWeight: 700, fontSize: { xs: "0.95rem", sm: "1rem" } }}
          >
            {amount}
          </Typography>
          <Box
            component="img"
            src={fromCurrency.logo}
            alt={fromCurrency.name}
            sx={{
              width: { xs: 22, sm: 24 },
              height: { xs: 22, sm: 24 },
              borderRadius: "50%",
              objectFit: "contain",
              flexShrink: 0,
            }}
          />
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              fontSize: { xs: "0.82rem", sm: "0.875rem" },
              whiteSpace: "nowrap",
            }}
          >
            {fromCurrency.name}
          </Typography>
        </Box>
      </Box>

      {/* ردیف Receive */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Typography
          variant="body2"
          sx={{
            color: "#ABABAB",
            fontSize: { xs: "15px", sm: "20px" },
            fontWeight: 700,
          }}
        >
          Receive :
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 1.5 },
          }}
        >
          <Typography
            variant="body1"
            sx={{ fontWeight: 700, fontSize: { xs: "0.95rem", sm: "1rem" } }}
          >
            {amount}
          </Typography>
          <Box
            component="img"
            src={toCurrency.logo}
            alt={toCurrency.name}
            sx={{
              width: { xs: 22, sm: 24 },
              height: { xs: 22, sm: 24 },
              borderRadius: "50%",
              objectFit: "contain",
              flexShrink: 0,
            }}
          />
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              fontSize: { xs: "0.82rem", sm: "0.875rem" },
              whiteSpace: "nowrap",
            }}
          >
            {toCurrency.name}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ borderColor: "#596B89", my: { xs: 2.5, sm: 3.5 } }} />

      {/* فیلد ایمیل */}
      <Box sx={{ mb: { xs: 3, sm: 4 } }}>
        <Typography
          variant="body2"
          sx={{
            color: "#ABABAB",
            mb: 1,
            fontSize: { xs: "14px", sm: "16px" },
            fontWeight: 700,
          }}
        >
          Email :
        </Typography>
        <TextField
          fullWidth
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          placeholder="Please Enter Your Email"
          sx={{
            bgcolor: "#1E2534",
            borderRadius: 2,
            "& .MuiOutlinedInput-notchedOutline": { border: "none" },
            "& .MuiOutlinedInput-input": {
              height: "auto",
              pt: "13px",
              pb: "15px",
              lineHeight: 1.5,
              fontSize: { xs: "0.9rem", sm: "1rem" },
            },
            "& input::placeholder": {
              color: "#FFFFFF",
              opacity: 1,
              fontSize: "14px",
            },
          }}
        />
      </Box>

      {/* لیست شرایط صرافی */}
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: 700,
          fontSize: { xs: "0.95rem", sm: "1rem" },
          mb: 2,
        }}
      >
        Exchange Conditions:
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 3 }}>
        {CONDITIONS.map((text, index) => (
          <Box
            key={index}
            sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}
          >
            <Box
              sx={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                bgcolor: "#1D8D94",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.75rem",
                fontWeight: 700,
                flexShrink: 0,
                mt: "2px",
              }}
            >
              {index + 1}
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: "#D1D5DB",
                lineHeight: 1.6,
                fontSize: { xs: "0.82rem", sm: "0.875rem" },
              }}
            >
              {text}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* چک‌باکس قوانین */}
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 1.5,
          mb: 2,
        }}
      >
        <Checkbox
          checked={agreed}
          onChange={(e) => {
            setAgreed(e.target.checked);
            if (error) setError("");
          }}
          sx={{ p: 0, mt: { xs: "2px", sm: 0 } }}
          icon={
            <Box
              sx={{
                width: 20,
                height: 20,
                borderRadius: "4px",
                bgcolor: "#1E2534",
              }}
            />
          }
          checkedIcon={
            <Box
              sx={{
                width: 20,
                height: 20,
                borderRadius: "4px",
                bgcolor: "#1D8D94",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CheckIcon sx={{ fontSize: 16, color: "#FFFFFF" }} />
            </Box>
          }
        />
        <Typography
          variant="body2"
          sx={{
            color: "#D1D5DB",
            fontSize: { xs: "0.82rem", sm: "0.875rem" },
            lineHeight: 1.5,
          }}
        >
          I Agree With The{" "}
          <Link href="#" underline="hover" sx={{ color: "#3B82F6" }}>
            AML Policy
          </Link>{" "}
          And{" "}
          <Link href="#" underline="hover" sx={{ color: "#3B82F6" }}>
            User Agreement.
          </Link>
        </Typography>
      </Box>

      {/* نمایش خطا در صورت خالی بودن ایمیل یا تیک نزدن قوانین */}
      {error && (
        <Typography sx={{ color: "#F66066", fontSize: "0.8rem", mb: 2 }}>
          {error}
        </Typography>
      )}

      {/* دکمه Confirm وسط‌چین */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: { xs: 3, sm: 4 },
        }}
      >
        <Button
          type="submit"
          variant="contained"
          sx={{
            width: "100%",
            maxWidth: 560,
            height: { xs: "52px", sm: "60px" },
            pt: "13px",
            pb: "15px",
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
          Confirm
        </Button>
      </Box>
    </Paper>
  );
};
