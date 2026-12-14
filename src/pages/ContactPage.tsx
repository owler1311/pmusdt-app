import { useState } from "react";
import { Box, Button, InputBase, Typography } from "@mui/material";

export const ContactPage = () => {
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, subject, message });
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        py: { xs: 4, sm: 6 },
        px: 2,
      }}
    >
      {/* کارت اصلی فرم */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          bgcolor: "#2A3342",
          borderRadius: { xs: "18px", sm: "20px" },
          width: "100%",
          maxWidth: "560px",
          p: { xs: 3, sm: 5 },
        }}
      >
        {/* تیتر و زیرتیتر */}
        <Typography
          sx={{
            fontSize: { xs: "26px", sm: "32px" },
            fontWeight: 700,
            lineHeight: { xs: "38px", sm: "49px" },
            width: "fit-content",
            background: "linear-gradient(90deg, #40A578 0%, #99D9A6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 1,
          }}
        >
          Contact Us
        </Typography>

        <Typography
          sx={{
            color: "#ABABAB",
            fontSize: { xs: "13px", sm: "14px" },
            mb: { xs: 2.5, sm: 3.5 },
            fontWeight: 700,
          }}
        >
          Reach Out And We Will Get In Touch Within 24 Hours.
        </Typography>

        {/* فیلد اول: Email */}
        <Typography sx={{ color: "white", fontSize: "14px", mb: 1 }}>
          Email :
        </Typography>
        <InputBase
          fullWidth
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Please Enter Your Email"
          sx={{
            bgcolor: "#242C39",
            borderRadius: "10px",
            height: "48px",
            px: 2,
            color: "white",
            fontSize: "14px",
            mb: 2.5,
            "& input::placeholder": {
              color: "#ABABAB",
              opacity: 1,
            },
          }}
        />

        {/* فیلد دوم: Subject */}
        <Typography sx={{ color: "white", fontSize: "14px", mb: 1 }}>
          Subject :
        </Typography>
        <InputBase
          fullWidth
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Please Enter Your Subject"
          sx={{
            bgcolor: "#242C39",
            borderRadius: "10px",
            height: "48px",
            px: 2,
            color: "white",
            fontSize: "14px",
            mb: 2.5,
            "& input::placeholder": {
              color: "#ABABAB",
              opacity: 1,
            },
          }}
        />

        {/* فیلد سوم: Message Text */}
        <Typography sx={{ color: "white", fontSize: "14px", mb: 1 }}>
          Message Text :
        </Typography>
        <InputBase
          fullWidth
          multiline
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Please Enter Your Message"
          sx={{
            bgcolor: "#242C39",
            borderRadius: "10px",
            p: 2,
            color: "white",
            fontSize: "14px",
            mb: { xs: 2.5, sm: 3.5 },
            "& textarea::placeholder": {
              color: "#ABABAB",
              opacity: 1,
            },
          }}
        />

        {/* دکمه Send */}
        <Button
          type="submit"
          fullWidth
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
          Send
        </Button>
      </Box>
    </Box>
  );
};
