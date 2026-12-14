import { useEffect, useRef, useState } from "react";
import {
  Box,
  Divider,
  MenuItem,
  Paper,
  Select,
  Typography,
} from "@mui/material";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { QRCodeSVG } from "qrcode.react";
import { PaymentSuccessView } from "./PaymentSuccessView";
import { PaymentUnsuccessView } from "./PaymentUnsuccessView";
import { PaymentWaitingView } from "./PaymentWaitingView";
import { PmToUsdtFormView, type PmSubmitData } from "./PmToUsdtFormView";
import { useAuth } from "../../context/AuthContext";
import { saveTransaction } from "../../services/transactionService";

interface CurrencyInfo {
  name: string;
  logo: string;
}

interface CompleteStepProps {
  amount: string;
  fromCurrency: CurrencyInfo;
  toCurrency: CurrencyInfo;
  isUsdtToPm: boolean;
}

type PaymentStatus = "pending" | "waiting" | "success" | "unsuccess";

const CONDITIONS = [
  "Any Change In Exchange Rate On The Binance Exchange Gives Us The Right To Recalculate The Amount Of The Application.",
  "The Rate For Your Application Will Be Fixed After 1 Confirmation Online.",
  "Funds Are Credited After 20 Transaction Confirmations.",
];

const BASE58_CHARS =
  "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const HEX_CHARS = "0123456789abcdef";

const generateTronAddress = (): string => {
  let address = "T";
  for (let i = 0; i < 33; i++) {
    const randomIndex = Math.floor(Math.random() * BASE58_CHARS.length);
    address += BASE58_CHARS[randomIndex];
  }
  return address;
};

const generateDigits = (length: number): string => {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += Math.floor(Math.random() * 10);
  }
  return result;
};

const generateTxId = (): string => {
  let hash = "";
  for (let i = 0; i < 64; i++) {
    hash += HEX_CHARS[Math.floor(Math.random() * HEX_CHARS.length)];
  }
  return hash;
};

const formatNow = (): string => {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  return `${dd}-${mm}-${yyyy}, ${hh}:${min}:${ss}`;
};

const TOTAL_SECONDS = 10;
const TOTAL_DURATION_MS = TOTAL_SECONDS * 1000;

export const CompleteStep = ({
  amount,
  fromCurrency,
  toCurrency,
  isUsdtToPm,
}: CompleteStepProps) => {
  const { user } = useAuth();
  const [status, setStatus] = useState<PaymentStatus>("pending");
  const [network, setNetwork] = useState("TRON");
  const [copied, setCopied] = useState(false);
  const [remainingMs, setRemainingMs] = useState(TOTAL_DURATION_MS);
  const hasSavedRef = useRef(false);

  const [networkAddresses, setNetworkAddresses] = useState<
    Record<string, string>
  >(() => ({
    TRON: generateTronAddress(),
    ERC20: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
    BEP20: "0x3f5CE5FBFe3E9af3971dD833D26bA9b5C936f0bE",
  }));

  const [receiptData, setReceiptData] = useState({
    eVoucher: "",
    activationCode: "",
    walletAddress: "",
    selectedNetwork: "TRON",
    txId: "",
    paidAt: "",
  });

  const currentAddress = networkAddresses[network] ?? networkAddresses.TRON;

  // شمارش معکوس ۱۰ ثانیه‌ای در وضعیت pending
  useEffect(() => {
    if (status !== "pending") return;

    const startTime = performance.now();
    let animationFrameId: number;

    const updateTimer = (now: number) => {
      const elapsed = now - startTime;
      const nextRemaining = Math.max(0, TOTAL_DURATION_MS - elapsed);
      setRemainingMs(nextRemaining);

      if (nextRemaining > 0) {
        animationFrameId = requestAnimationFrame(updateTimer);
      } else {
        setStatus("unsuccess");
        if (!hasSavedRef.current) {
          hasSavedRef.current = true;
          void saveTransaction({
            userId: user?.id,
            direction: isUsdtToPm ? "USDT_TO_PM" : "PM_TO_USDT",
            fromCurrency: fromCurrency.name,
            toCurrency: toCurrency.name,
            amount: Number(amount) || 0,
            network: isUsdtToPm ? network : "PERFECT_MONEY",
            walletAddress: isUsdtToPm ? currentAddress : undefined,
            status: "unsuccess",
          });
        }
      }
    };

    animationFrameId = requestAnimationFrame(updateTimer);

    return () => cancelAnimationFrame(animationFrameId);
  }, [
    status,
    user?.id,
    isUsdtToPm,
    fromCurrency.name,
    toCurrency.name,
    amount,
    network,
    currentAddress,
  ]);

  // انتقال خودکار از حالت waiting به success بعد از ۳.۵ ثانیه در مسیر PM -> USDT
  useEffect(() => {
    if (status !== "waiting") return;

    const timeout = setTimeout(() => {
      const generatedTxId = generateTxId();
      const paidTimestamp = formatNow();

      setReceiptData((prev) => ({
        ...prev,
        txId: generatedTxId,
        paidAt: paidTimestamp,
      }));
      setStatus("success");

      if (!hasSavedRef.current) {
        hasSavedRef.current = true;
        void saveTransaction({
          userId: user?.id,
          direction: "PM_TO_USDT",
          fromCurrency: fromCurrency.name,
          toCurrency: toCurrency.name,
          amount: Number(amount) || 0,
          network: receiptData.selectedNetwork,
          walletAddress: receiptData.walletAddress,
          eVoucher: receiptData.eVoucher,
          activationCode: receiptData.activationCode,
          txId: generatedTxId,
          status: "success",
        });
      }
    }, 3500);

    return () => clearTimeout(timeout);
  }, [
    status,
    user?.id,
    fromCurrency.name,
    toCurrency.name,
    amount,
    receiptData.selectedNetwork,
    receiptData.walletAddress,
    receiptData.eVoucher,
    receiptData.activationCode,
  ]);

  // شبیه‌ساز پرداخت در مسیر USDT -> PM (با کلیک روی QR کد)
  const handleSimulateUsdtPayment = () => {
    if (status !== "pending") return;

    const generatedVoucher = generateDigits(10);
    const generatedActivation = generateDigits(16);
    const paidTimestamp = formatNow();

    setReceiptData({
      eVoucher: generatedVoucher,
      activationCode: generatedActivation,
      walletAddress: currentAddress,
      selectedNetwork: network,
      txId: "",
      paidAt: paidTimestamp,
    });
    setStatus("success");

    if (!hasSavedRef.current) {
      hasSavedRef.current = true;
      void saveTransaction({
        userId: user?.id,
        direction: "USDT_TO_PM",
        fromCurrency: fromCurrency.name,
        toCurrency: toCurrency.name,
        amount: Number(amount) || 0,
        network,
        walletAddress: currentAddress,
        eVoucher: generatedVoucher,
        activationCode: generatedActivation,
        status: "success",
      });
    }
  };

  // ثبت فرم در مسیر PM -> USDT
  const handlePmSubmit = (data: PmSubmitData) => {
    if (status !== "pending") return;

    setReceiptData({
      eVoucher: data.pmCode,
      activationCode: data.activationCode,
      walletAddress: data.walletAddress,
      selectedNetwork: data.network,
      txId: "",
      paidAt: "",
    });
    setStatus("waiting");
  };

  const handleRetry = () => {
    hasSavedRef.current = false;
    setNetworkAddresses((prev) => ({
      ...prev,
      TRON: generateTronAddress(),
    }));
    setRemainingMs(TOTAL_DURATION_MS);
    setStatus("pending");
  };

  const timeLeft = Math.ceil(remainingMs / 1000);
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  const totalMinutes = String(Math.floor(TOTAL_SECONDS / 60)).padStart(2, "0");
  const totalSecondsFormatted = String(TOTAL_SECONDS % 60).padStart(2, "0");

  // محاسبات هندسی تایمر دایره‌ای
  const size = 148;
  const strokeWidth = 2;
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const fraction = Math.max(0, Math.min(1, remainingMs / TOTAL_DURATION_MS));
  const strokeDashoffset = circumference * (1 - fraction);

  const angle = fraction * 2 * Math.PI;
  const dotX = center + radius * Math.cos(angle);
  const dotY = center + radius * Math.sin(angle);

  const activeColor = timeLeft === 0 ? "#F66066" : "#40A578";

  const handleCopy = () => {
    navigator.clipboard.writeText(currentAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 900,
        mx: "auto",
        p: { xs: 2.25, sm: 5 },
        borderRadius: { xs: "20px", sm: 4 },
        bgcolor: "#2A3342",
      }}
    >
      {/* ردیف بالا: تیتر + تایمر دایره‌ای (فقط در حالت pending نمایش داده می‌شود) */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          gap: { xs: 2.5, sm: 2 },
          mb: { xs: 3, sm: 4 },
          minHeight: { xs: "auto", sm: status === "pending" ? size : "auto" },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1.1rem", sm: "1.25rem" },
            alignSelf: { xs: "flex-start", sm: "auto" },
          }}
        >
          Transaction Details :
        </Typography>

        {status === "pending" && (
          <Box
            sx={{
              position: "relative",
              width: size,
              height: size,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg
              width={size}
              height={size}
              style={{
                transform: "rotate(-90deg)",
                position: "absolute",
                overflow: "visible",
              }}
            >
              <defs>
                <linearGradient
                  id="timerArcGradient"
                  x1="100%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor={activeColor}
                    stopOpacity="0.05"
                  />
                  <stop
                    offset="55%"
                    stopColor={activeColor}
                    stopOpacity="0.55"
                  />
                  <stop offset="100%" stopColor={activeColor} stopOpacity="1" />
                </linearGradient>

                <filter
                  id="timerDotGlow"
                  x="-100%"
                  y="-100%"
                  width="300%"
                  height="300%"
                >
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="transparent"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth={strokeWidth}
              />

              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="transparent"
                stroke="url(#timerArcGradient)"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />

              {remainingMs > 0 && (
                <circle
                  cx={dotX}
                  cy={dotY}
                  r={4.5}
                  fill={activeColor}
                  filter="url(#timerDotGlow)"
                />
              )}
            </svg>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1,
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  mb: 0.6,
                }}
              >
                Time For Payment
              </Typography>
              <Typography
                sx={{
                  fontSize: "1.6rem",
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: activeColor,
                  my: 0.4,
                }}
              >
                {minutes} : {seconds}
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  mt: 0.6,
                }}
              >
                <NotificationsNoneOutlinedIcon
                  sx={{ fontSize: 14, color: "#FFFFFF" }}
                />
                <Typography
                  sx={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "#FFFFFF",
                  }}
                >
                  {totalMinutes} : {totalSecondsFormatted}
                </Typography>
              </Box>
            </Box>
          </Box>
        )}
      </Box>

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
          sx={{ color: "#ABABAB", fontSize: { xs: "0.85rem", sm: "0.875rem" } }}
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
          sx={{ color: "#ABABAB", fontSize: { xs: "0.85rem", sm: "0.875rem" } }}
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

      <Divider sx={{ borderColor: "#374151", my: { xs: 2.5, sm: 3.5 } }} />

      {/* حالت ۱: در انتظار پرداخت (مسیر USDT -> PM) */}
      {status === "pending" && isUsdtToPm && (
        <>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "stretch", md: "center" },
              gap: { xs: 3, md: 4 },
              mb: { xs: 3, sm: 4 },
            }}
          >
            <Box sx={{ flex: 1, width: "100%", minWidth: 0 }}>
              <Typography
                variant="body2"
                sx={{
                  color: "#D1D5DB",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.82rem", sm: "0.875rem" },
                  mb: 2.5,
                }}
              >
                Choose Network And To Receive {amount} {toCurrency.name}, Please
                Deposit {amount} {fromCurrency.name} To The Address Below:
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  bgcolor: "#1E2534",
                  borderRadius: 2,
                  overflow: "hidden",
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

                <Box
                  onClick={handleCopy}
                  title="Click to copy"
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: { xs: 1.5, sm: 2 },
                    py: 1,
                    cursor: "pointer",
                    overflow: "hidden",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#FFFFFF",
                      fontFamily: "monospace",
                      fontSize: { xs: "0.78rem", sm: "0.875rem" },
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {currentAddress}
                  </Typography>
                  {copied ? (
                    <CheckIcon
                      sx={{
                        fontSize: 18,
                        color: "#40A578",
                        ml: 1,
                        flexShrink: 0,
                      }}
                    />
                  ) : (
                    <ContentCopyIcon
                      sx={{
                        fontSize: 16,
                        color: "#ABABAB",
                        ml: 1,
                        flexShrink: 0,
                      }}
                    />
                  )}
                </Box>
              </Box>
            </Box>

            <Box
              onClick={handleSimulateUsdtPayment}
              title="Click QR code to simulate payment"
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: "#1E2534",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                alignSelf: { xs: "center", md: "auto" },
                flexShrink: 0,
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  transform: "scale(1.03)",
                  boxShadow: "0 0 18px rgba(64, 165, 120, 0.35)",
                },
              }}
            >
              <QRCodeSVG
                value={currentAddress}
                size={118}
                bgColor="#1E2534"
                fgColor="#E4E4E4"
                level="M"
              />
            </Box>
          </Box>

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

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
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
        </>
      )}

      {/* حالت ۲: در انتظار پرداخت (مسیر PM -> USDT) */}
      {status === "pending" && !isUsdtToPm && (
        <PmToUsdtFormView onSubmit={handlePmSubmit} />
      )}

      {/* حالت ۳: در حال انتقال وجه به ولت تتر (Waiting ...) */}
      {status === "waiting" && (
        <PaymentWaitingView
          amount={amount}
          walletAddress={receiptData.walletAddress}
        />
      )}

      {/* حالت ۴: پرداخت موفق (هر دو مسیر) */}
      {status === "success" && (
        <PaymentSuccessView
          isUsdtToPm={isUsdtToPm}
          amount={amount}
          fromCurrencyName={fromCurrency.name}
          eVoucher={receiptData.eVoucher}
          activationCode={receiptData.activationCode}
          walletAddress={receiptData.walletAddress}
          txId={receiptData.txId}
          paidAt={receiptData.paidAt}
        />
      )}

      {/* حالت ۵: پایان مهلت پرداخت (هر دو مسیر) */}
      {status === "unsuccess" && <PaymentUnsuccessView onRetry={handleRetry} />}
    </Paper>
  );
};
