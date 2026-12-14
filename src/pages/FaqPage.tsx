import { useState } from "react";
import {
  Box,
  Button,
  Collapse,
  Container,
  InputBase,
  Typography,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import searchIcon from "../assets/searchIcon.svg";
import playIcon from "../assets/playIcon.svg";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
  tag: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    id: 1,
    question: "How To Complete Identity Verification For A Personal Account?",
    answer:
      "You Can Access The Identity Verification From [Account] - [Identification], Or Click [Verify] / [Get Verified] From The Homepage Banners. You Can Check Your Current Verification Level On The Page, Which Determines The Trading Limit Of Your Account. To Increase Your Limit, Please Complete The Respective Identity Verification Level.",
    tag: "# Verify Account",
  },
  {
    id: 2,
    question:
      "How To Complete Identity Verification For A Personal Account On The Pmusdt Website?",
    answer:
      "You Can Access The Identity Verification From [Account] - [Identification], Or Click [Verify] / [Get Verified] From The Homepage Banners. You Can Check Your Current Verification Level On The Page, Which Determines The Trading Limit Of Your Account. To Increase Your Limit, Please Complete The Respective Identity Verification Level.",
    tag: "# Verify Account",
  },
  {
    id: 3,
    question:
      "How To Complete Identity Verification For A Personal Account On The Pmusdt Website?",
    answer:
      "Go to your account settings, select the email section, and follow the two-step security verification process to update your registered email address safely.",
    tag: "# Change Email",
  },
  {
    id: 4,
    question:
      "How To Complete Identity Verification For A Personal Account On The Pmusdt Website?",
    answer:
      "Click on 'Forgot Password' on the login page, enter your registered email address, and use the verification code sent to your inbox to set a new password.",
    tag: "# Forgot Password",
  },
  {
    id: 5,
    question:
      "How To Complete Identity Verification For A Personal Account On The Pmusdt Website?",
    answer:
      "If your transaction is delayed, please verify the network confirmation status using your TxID or contact our 24/7 support team with your order details.",
    tag: "# Payment Problems",
  },
  {
    id: 6,
    question:
      "How To Complete Identity Verification For A Personal Account On The Pmusdt Website?",
    answer:
      "Select your source and destination currencies on the homepage exchange box, enter the amount, provide your wallet address, and confirm the transaction.",
    tag: "# How To Trade",
  },
  {
    id: 7,
    question:
      "How To Complete Identity Verification For A Personal Account On The Pmusdt Website?",
    answer:
      "You Can Access The Identity Verification From [Account] - [Identification], Or Click [Verify] / [Get Verified] From The Homepage Banners. You Can Check Your Current Verification Level On The Page.",
    tag: "# Verify Account",
  },
];

const TAGS = [
  "# Verify Account",
  "# Change Email",
  "# Forgot Password",
  "# Payment Problems",
  "# How To Trade",
];

const PLACEHOLDER_COLOR = "white";

export const FaqPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const handleToggle = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleTagClick = (tag: string) => {
    setSelectedTag((prev) => (prev === tag ? null : tag));
  };

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag ? item.tag === selectedTag : true;
    return matchesSearch && matchesTag;
  });

  return (
    <Container
      maxWidth="lg"
      sx={{ pt: { xs: 3, md: 5 }, pb: { xs: 5, md: 8 } }}
    >
      {/* باکس بالایی: تیتر Help Center، سرچ‌باکس و هشتگ‌ها */}
      <Box
        sx={{
          bgcolor: "#2A3342",
          borderRadius: { xs: "18px", md: "24px" },
          px: { xs: 2, sm: 3, md: 6 },
          py: { xs: 3, md: 5 },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mb: { xs: 3.5, md: 5 },
        }}
      >
        {/* تیتر گرادینتی Help Center */}
        <Typography
          sx={{
            fontSize: { xs: "24px", sm: "28px", md: "36px" },
            fontWeight: 700,
            width: "fit-content",
            background: "linear-gradient(90deg, #40A578 0%, #99D9A6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: { xs: 2.5, md: 3.5 },
          }}
        >
          Help Center
        </Typography>

        {/* ردیف اینپوت جست‌وجو و دکمه Search */}
        <Box
          sx={{
            width: "100%",
            maxWidth: "740px",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: { xs: 1.5, sm: 2 },
            mb: 2.5,
          }}
        >
          <Box
            sx={{
              flex: 1,
              bgcolor: "#242C39",
              borderRadius: "10px",
              height: { xs: "50px", sm: "60px" },
              px: 2,
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Box
              component="img"
              src={searchIcon}
              alt="Search"
              sx={{
                width: "20px",
                height: "20px",
                flexShrink: 0,
              }}
            />
            <InputBase
              fullWidth
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find Your Desired Question"
              sx={{
                color: "white",
                fontSize: { xs: "13px", sm: "14px" },
                "& input::placeholder": {
                  color: PLACEHOLDER_COLOR,
                  opacity: 1,
                  fontWeight: 700,
                },
              }}
            />
          </Box>

          <Button
            sx={{
              bgcolor: "#1D8D94",
              color: "white",
              textTransform: "none",
              fontSize: "15px",
              fontWeight: 700,
              height: { xs: "48px", sm: "60px" },
              px: 4.5,
              borderRadius: "10px",
              flexShrink: 0,
              boxShadow: "0px 4px 20px 0px rgba(29, 141, 148, 0.3)",
              "&:hover": {
                bgcolor: "#17767C",
                boxShadow: "0px 4px 20px 0px rgba(29, 141, 148, 0.45)",
              },
            }}
          >
            Search
          </Button>
        </Box>

        {/* ردیف تگ‌های فیلتر سریع */}
        <Box
          sx={{
            width: "100%",
            maxWidth: "740px",
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              md: "repeat(5, 1fr)",
            },
            gap: { xs: 1.25, sm: 1.5 },
          }}
        >
          {TAGS.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <Box
                key={tag}
                onClick={() => handleTagClick(tag)}
                sx={{
                  bgcolor: isActive ? "#1D8D94" : "transparent",
                  border: "1px solid",
                  borderColor: isActive ? "#1D8D94" : "#364153",
                  color: isActive ? "white" : "#7B8798",
                  fontSize: "12px",
                  fontWeight: 500,
                  py: 1.1,
                  px: 1,
                  borderRadius: "8px",
                  textAlign: "center",
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    color: "white",
                    borderColor: isActive ? "#1D8D94" : "#4E5D75",
                  },
                }}
              >
                {tag}
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* لیست آکاردئون سوالات متداول */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "820px",
          mx: "auto",
          display: "flex",
          flexDirection: "column",
          gap: { xs: 2, sm: 2.5 },
        }}
      >
        {filteredFaqs.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <Box
              key={item.id}
              sx={{
                bgcolor: isOpen ? "#242C39" : "#2A3342",
                border: isOpen ? "1px solid #364153" : "1px solid transparent",
                borderRadius: "14px",
                px: { xs: 2, sm: 3.5 },
                py: { xs: 1.8, sm: 2.2 },
                transition: "all 0.2s ease",
              }}
            >
              {/* هدر سوال */}
              <Box
                onClick={() => handleToggle(item.id)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  cursor: "pointer",
                  userSelect: "none",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Box
                    component="img"
                    src={playIcon}
                    alt="Play"
                    sx={{
                      width: "10px",
                      height: "10px",
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    sx={{
                      color: "white",
                      fontSize: { xs: "14px", sm: "15px" },
                      fontWeight: 700,
                    }}
                  >
                    {item.question}
                  </Typography>
                </Box>

                <KeyboardArrowDownIcon
                  sx={{
                    color: "#ABABAB",
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.25s ease",
                    flexShrink: 0,
                  }}
                />
              </Box>

              {/* متن پاسخ بازشونده */}
              <Collapse in={isOpen}>
                <Typography
                  sx={{
                    color: "#ABABAB",
                    fontSize: "13px",
                    lineHeight: 1.9,
                    mt: 2,
                    pl: { xs: 0, sm: 2.8 },
                  }}
                >
                  {item.answer}
                </Typography>
              </Collapse>
            </Box>
          );
        })}
      </Box>
    </Container>
  );
};
