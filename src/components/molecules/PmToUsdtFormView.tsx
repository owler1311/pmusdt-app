import { useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export interface PmSubmitData {
  pmCode: string;
  activationCode: string;
  network: string;
  walletAddress: string;
}

interface PmToUsdtFormViewProps {
  onSubmit: (data: PmSubmitData) => void;
}

const getInputSx = (hasError: boolean) => ({
  bgcolor: "#1E2534",
  borderRadius: 2,
  "& .MuiOutlinedInput-notchedOutline": {
    border: hasError ? "1px solid #F66066" : "none",
  },
  "& .MuiOutlinedInput-input": {
    height: "auto",
    pt: { xs: "12px", sm: "15px" },
    pb: { xs: "12px", sm: "15px" },
    lineHeight: 1.5,
    fontSize: { xs: "0.9rem", sm: "1rem" },
    color: "#FFFFFF",
  },
  "& input::placeholder": {
    color: "#ABABAB",
    fontSize: { xs: "0.85rem", sm: "0.95rem" },
    opacity: 1,
  },
});

export const PmToUsdtFormView = ({ onSubmit }: PmToUsdtFormViewProps) => {
  const [pmCode, setPmCode] = useState("");
  const [activationCode, setActivationCode] = useState("");
  const [network, setNetwork] = useState("TRON");
  const [walletAddress, setWalletAddress] = useState("");

  const [pmCodeError, setPmCodeError] = useState("");
  const [activationCodeError, setActivationCodeError] = useState("");
  const [addressError, setAddressError] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setPmCodeError("");
    setActivationCodeError("");
    setAddressError("");

    let isValid = true;

    if (!pmCode.trim()) {
      setPmCodeError("Please Enter Perfect Money Code");
      isValid = false;
    }

    if (!activationCode.trim()) {
      setActivationCodeError("Please Enter Activation Code");
      isValid = false;
    }

    if (!walletAddress.trim()) {
      setAddressError("Please Enter Wallet Address");
      isValid = false;
    }

    if (isValid) {
      onSubmit({
        pmCode: pmCode.trim(),
        activationCode: activationCode.trim(),
        network,
        walletAddress: walletAddress.trim(),
      });
    }
  };

  return (
    <Box
      component="form"
      noValidate
      onSubmit={handleFormSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: { xs: 2.25, sm: 3 },
      }}
    >
      {/* Perfect Money Code */}
      <Box>
        <Typography
          variant="body2"
          sx={{
            mb: 1,
            color: "#ABABAB",
            fontSize: { xs: "0.82rem", sm: "0.875rem" },
          }}
        >
          Perfect Money Code :
        </Typography>
        <TextField
          fullWidth
          value={pmCode}
          onChange={(e) => {
            setPmCode(e.target.value);
            if (pmCodeError) setPmCodeError("");
          }}
          placeholder="Please Enter Perfect Money Code"
          sx={getInputSx(Boolean(pmCodeError))}
        />
        {pmCodeError && (
          <Typography sx={{ color: "#F66066", fontSize: "0.75rem", mt: 1 }}>
            {pmCodeError}
          </Typography>
        )}
      </Box>

      {/* Activation Code */}
      <Box>
        <Typography
          variant="body2"
          sx={{
            mb: 1,
            color: "#ABABAB",
            fontSize: { xs: "0.82rem", sm: "0.875rem" },
          }}
        >
          Activation Code :
        </Typography>
        <TextField
          fullWidth
          value={activationCode}
          onChange={(e) => {
            setActivationCode(e.target.value);
            if (activationCodeError) setActivationCodeError("");
          }}
          placeholder="Please Enter Activation Code"
          sx={getInputSx(Boolean(activationCodeError))}
        />
        {activationCodeError && (
          <Typography sx={{ color: "#F66066", fontSize: "0.75rem", mt: 1 }}>
            {activationCodeError}
          </Typography>
        )}
      </Box>

      {/* Choose Network And Enter Wallet Address */}
      <Box>
        <Typography
          variant="body2"
          sx={{
            mb: 1,
            color: "#ABABAB",
            fontSize: { xs: "0.82rem", sm: "0.875rem" },
          }}
        >
          Choose Network And Enter Wallet Address :
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "#1E2534",
            borderRadius: 2,
            overflow: "hidden",
            border: addressError ? "1px solid #F66066" : "none",
          }}
        >
          <Select
            value={network}
            onChange={(e) => setNetwork(e.target.value)}
            size="small"
            IconComponent={KeyboardArrowDownIcon}
            sx={{
              bgcolor: "#1D8D94",
              color: "#FFFFFF",
              fontWeight: 700,
              height: { xs: "48px", sm: "57px" },
              fontSize: { xs: "0.8rem", sm: "0.85rem" },
              borderRadius: 2,
              minWidth: { xs: 92, sm: 112 },
              flexShrink: 0,
              "& .MuiSelect-select": {
                pl: { xs: 1.5, sm: 2.5 },
                pr: { xs: "30px !important", sm: "38px !important" },
                display: "flex",
                alignItems: "center",
              },
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },
              "& .MuiSvgIcon-root": {
                color: "#FFFFFF",
                fontSize: "1.2rem",
                right: { xs: 8, sm: 12 },
              },
            }}
          >
            <MenuItem value="TRON">TRON</MenuItem>
            <MenuItem value="ERC20">ERC20</MenuItem>
            <MenuItem value="BEP20">BEP20</MenuItem>
          </Select>

          <TextField
            fullWidth
            value={walletAddress}
            onChange={(e) => {
              setWalletAddress(e.target.value);
              if (addressError) setAddressError("");
            }}
            placeholder="Please Enter Address"
            sx={{
              minWidth: 0,
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },
              "& .MuiOutlinedInput-input": {
                px: { xs: 1.5, sm: 2 },
                py: { xs: "12px", sm: "15px" },
                fontSize: { xs: "0.85rem", sm: "0.95rem" },
                color: "#FFFFFF",
                fontFamily: "monospace",
              },
              "& input::placeholder": {
                color: "#ABABAB",
                fontFamily: "inherit",
                fontSize: { xs: "0.82rem", sm: "0.95rem" },
                opacity: 1,
              },
            }}
          />
        </Box>
        {addressError && (
          <Typography sx={{ color: "#F66066", fontSize: "0.75rem", mt: 1 }}>
            {addressError}
          </Typography>
        )}
      </Box>

      {/* Submit Button */}
      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{
          mt: { xs: 0.5, sm: 1 },
          height: { xs: "52px", sm: "60px" },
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
        Submit
      </Button>
    </Box>
  );
};
