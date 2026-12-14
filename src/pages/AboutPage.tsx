import { Box, Container, Typography } from "@mui/material";
import contentIcon from "../assets/contentIcon.png";

export const AboutPage = () => {
  return (
    <Container
      maxWidth="lg"
      sx={{ pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 6 } }}
    >
      {/* کارت اصلی بخش بالایی */}
      <Box
        sx={{
          bgcolor: "#2A3342",
          borderRadius: { xs: "20px", md: "24px" },
          px: { xs: 3, md: 7 },
          pt: { xs: 3.5, md: 5 },
          pb: 0,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: 3, md: 4 },
          overflow: "hidden",
        }}
      >
        {/* ستون سمت چپ: تیتر گرادینتی و متن توضیحات */}
        <Box
          sx={{
            maxWidth: "540px",
            pb: { xs: 1, md: 6 },
            pt: { xs: 0, md: 1 },
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "24px", sm: "32px", md: "38px" },
              fontWeight: 700,
              lineHeight: 1.35,
              width: "fit-content",
              background: "linear-gradient(90deg, #40A578 0%, #99D9A6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: { xs: 2, md: 3 },
            }}
          >
            We Are Here To Make
            <br />
            Your Transaction
            <br />
            Much Easier
          </Typography>

          <Typography
            sx={{
              color: "#ABABAB",
              fontSize: { xs: "13px", sm: "14px" },
              lineHeight: 1.9,
              fontWeight: 700,
            }}
          >
            At Pmusdt.Com, We Believe That Everyone Should Have The Freedom To
            Earn, Hold, Spend, Share And Give Their Money – No Matter Who You
            Are Or Where You Come From.
          </Typography>
        </Box>

        {/* ستون سمت راست: دایره تیره (Ellipse 31) چسبیده به پایین کارت */}
        <Box
          sx={{
            width: { xs: "240px", sm: "350px", md: "410px" },
            height: { xs: "240px", sm: "350px", md: "410px" },
            borderRadius: "50%",
            bgcolor: "#242C39",
            flexShrink: 0,
            alignSelf: { xs: "center", md: "flex-end" },
            mb: { xs: "-18px", md: "-24px" },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <Box
            component="img"
            src={contentIcon}
            alt="About Us"
            sx={{
              width: "80%",
              height: "80%",
              objectFit: "contain",
              mb: "12px",
            }}
          />
        </Box>
      </Box>

      {/* خط عمودی اتصال به کارت Our Mission */}
      <Box
        sx={{
          width: "1px",
          height: { xs: "40px", md: "65px" },
          bgcolor: "#2E3E59",
          mx: "auto",
        }}
      />

      {/* کارت Our Mission */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "657px",
          mx: "auto",
          border: "1px solid #2E3E59",
          borderRadius: { xs: "18px", md: "24px" },
          px: { xs: 3, sm: 6 },
          py: { xs: 3, sm: 5 },
        }}
      >
        <Typography
          sx={{
            color: "white",
            fontSize: { xs: "22px", sm: "28px", md: "32px" },
            fontWeight: 700,
            mb: { xs: 1.5, sm: 2 },
          }}
        >
          Our Mission
        </Typography>

        <Typography
          sx={{
            color: "#ABABAB",
            fontSize: { xs: "14px", sm: "16px", md: "18px" },
            lineHeight: { xs: 1.8, md: 2 },
            fontWeight: 700,
          }}
        >
          Today, Pmusdt.Com Is The World&apos;s Leading Blockchain Ecosystem,
          With A Product Suite That Includes The Largest Digital Asset Exchange.
          Our Mission Is To Be The Infrastructure Provider For Crypto In
          Tomorrow&apos;s World.
        </Typography>
      </Box>

      {/* خط عمودی اتصال به کارت پایینی */}
      <Box
        sx={{
          width: "1px",
          height: { xs: "40px", md: "65px" },
          bgcolor: "#2E3E59",
          mx: "auto",
        }}
      />

      {/* کارت Our vision */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "657px",
          mx: "auto",
          border: "1px solid #2E3E59",
          borderRadius: { xs: "18px", md: "24px" },
          px: { xs: 3, sm: 6 },
          py: { xs: 3, sm: 5 },
        }}
      >
        <Typography
          sx={{
            color: "white",
            fontSize: { xs: "22px", sm: "28px", md: "32px" },
            fontWeight: 700,
            mb: { xs: 1.5, sm: 2 },
          }}
        >
          Our vision
        </Typography>

        <Typography
          sx={{
            color: "#ABABAB",
            fontSize: { xs: "14px", sm: "16px", md: "18px" },
            lineHeight: { xs: 1.8, md: 2 },
            fontWeight: 700,
          }}
        >
          Our vision is to increase the freedom of money globally. We believe
          that by spreading this freedom, we can significantly improve lives
          around the world.
        </Typography>
      </Box>

      {/* خط عمودی اتصال به کارت پایینی */}
      <Box
        sx={{
          width: "1px",
          height: { xs: "40px", md: "65px" },
          bgcolor: "#2E3E59",
          mx: "auto",
        }}
      />

      {/* کارت Our values */}
      <Box
        sx={{
          width: "100%",
          maxWidth: "657px",
          mx: "auto",
          border: "1px solid #2E3E59",
          borderRadius: { xs: "18px", md: "24px" },
          px: { xs: 3, sm: 6 },
          py: { xs: 3, sm: 5 },
        }}
      >
        <Typography
          sx={{
            color: "white",
            fontSize: { xs: "22px", sm: "28px", md: "32px" },
            fontWeight: 700,
            mb: { xs: 1.5, sm: 2 },
          }}
        >
          Our values
        </Typography>

        <Typography
          sx={{
            color: "#ABABAB",
            fontSize: { xs: "14px", sm: "16px", md: "18px" },
            lineHeight: { xs: 1.8, md: 2 },
            fontWeight: 700,
          }}
        >
          pmusdt.com Core Values guide our behavior, decisions, and action,
          enabling unified collaboration across our diverse, international
          teams.
        </Typography>
      </Box>
    </Container>
  );
};
