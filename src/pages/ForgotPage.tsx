import { useState } from "react";
import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { supabase } from "../lib/supabase";

export const ForgotPage = () => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [serverError, setServerError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setEmailError("");
    setServerError("");
    setSuccessMsg("");

    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (!trimmedEmail) {
      setEmailError("Please Enter Your Email");
      return;
    }

    if (!emailRegex.test(trimmedEmail)) {
      setEmailError("The email entered is invalid");
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
      redirectTo: `${window.location.origin}/change-password`,
    });
    setIsSubmitting(false);

    if (error) {
      setServerError(error.message);
      return;
    }

    setSuccessMsg(
      "Password reset link has been sent to your email. Please check your inbox.",
    );
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        py: { xs: 4, sm: 8 },
        px: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 560,
          p: { xs: 3, sm: 5 },
          borderRadius: { xs: "20px", sm: "30px" },
          bgcolor: "#2A3342",
        }}
      >
        <Typography
          component="h1"
          variant="h4"
          sx={{
            width: "fit-content",
            mx: "auto",
            textAlign: "center",
            fontWeight: 700,
            fontSize: { xs: "1.65rem", sm: "2.125rem" },
            mb: { xs: 3, sm: 4 },
            lineHeight: 1.4,
            background: "linear-gradient(90deg, #1D8D94 0%, #99D9A6 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Forget Password
        </Typography>

        <Box
          component="form"
          noValidate
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: { xs: 2.5, sm: 3 },
          }}
        >
          <Box>
            <Typography
              variant="body2"
              sx={{ mb: 1, color: "#ABABAB", fontWeight: 700 }}
            >
              Email :
            </Typography>
            <TextField
              fullWidth
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError("");
                if (serverError) setServerError("");
                if (successMsg) setSuccessMsg("");
              }}
              placeholder="Please Enter Your Email"
              sx={{
                bgcolor: "#1E2534",
                borderRadius: 2,
                "& .MuiOutlinedInput-notchedOutline": {
                  border: emailError ? "1px solid #F66066" : "none",
                },
                "& .MuiOutlinedInput-input": {
                  height: "auto",
                  pt: { xs: "12px", sm: "13px" },
                  pb: { xs: "13px", sm: "15px" },
                  lineHeight: 1.5,
                  fontSize: { xs: "0.9rem", sm: "1rem" },
                },
                "& input::placeholder": {
                  color: "#FFFFFF",
                  opacity: 1,
                },
              }}
            />
            {emailError && (
              <Typography sx={{ color: "#F66066", fontSize: "0.75rem", mt: 1 }}>
                {emailError}
              </Typography>
            )}
          </Box>

          {serverError && (
            <Typography
              sx={{
                color: "#F66066",
                fontSize: "0.85rem",
                textAlign: "center",
              }}
            >
              {serverError}
            </Typography>
          )}

          {successMsg && (
            <Typography
              sx={{
                color: "#40A578",
                fontSize: "0.85rem",
                textAlign: "center",
                lineHeight: 1.6,
              }}
            >
              {successMsg}
            </Typography>
          )}

          <Button
            type="submit"
            fullWidth
            disabled={isSubmitting}
            variant="contained"
            sx={{
              height: { xs: "52px", sm: "60px" },
              pb: { xs: 0, sm: "8px" },
              lineHeight: 1,
              borderRadius: 2,
              fontWeight: 700,
              fontSize: { xs: "0.95rem", sm: "1rem" },
              textTransform: "none",
              color: "white",
              boxShadow: "0px 0px 20px rgba(29, 141, 148, 0.55)",
              mb: { xs: 1, sm: "20px" },
              "&:hover": {
                opacity: 0.9,
                boxShadow: "0px 0px 25px rgba(29, 141, 148, 0.7)",
              },
            }}
          >
            {isSubmitting ? "Sending..." : "Confirm"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};
