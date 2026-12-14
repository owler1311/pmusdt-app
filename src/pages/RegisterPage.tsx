import { useState } from "react";
import { Box, Button, Link, Paper, TextField, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const getInputSx = (hasError: boolean) => ({
  bgcolor: "#1E2534",
  borderRadius: 2,
  "& .MuiOutlinedInput-notchedOutline": {
    border: hasError ? "1px solid #F66066" : "none",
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
});

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [authError, setAuthError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setNameError("");
    setEmailError("");
    setPasswordError("");
    setAuthError("");

    let isValid = true;

    if (!name.trim()) {
      setNameError("Please Enter Your Name");
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!email.trim()) {
      setEmailError("Please Enter Your Email");
      isValid = false;
    } else if (!emailRegex.test(email)) {
      setEmailError("The Email Is Incorrect");
      isValid = false;
    }

    if (!password) {
      setPasswordError("Please Enter Your Password");
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      isValid = false;
    }

    if (!isValid) return;

    setIsSubmitting(true);
    const { error } = await register(name, email, password);
    setIsSubmitting(false);

    if (error) {
      setAuthError(error);
      return;
    }

    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: { xs: 4, sm: 6 },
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
          Register
        </Typography>

        <Box
          component="form"
          noValidate
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: { xs: 2.25, sm: 3 },
          }}
        >
          {/* Name Field */}
          <Box>
            <Typography variant="body2" sx={{ mb: 1, color: "#ABABAB" }}>
              Name :
            </Typography>
            <TextField
              fullWidth
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError("");
                if (authError) setAuthError("");
              }}
              placeholder="Please Enter Your Name"
              sx={getInputSx(Boolean(nameError))}
            />
            {nameError && (
              <Typography sx={{ color: "#F66066", fontSize: "0.75rem", mt: 1 }}>
                {nameError}
              </Typography>
            )}
          </Box>

          {/* Email Field */}
          <Box>
            <Typography variant="body2" sx={{ mb: 1, color: "#ABABAB" }}>
              Email :
            </Typography>
            <TextField
              fullWidth
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError("");
                if (authError) setAuthError("");
              }}
              placeholder="Please Enter Your Email"
              sx={getInputSx(Boolean(emailError))}
            />
            {emailError && (
              <Typography sx={{ color: "#F66066", fontSize: "0.75rem", mt: 1 }}>
                {emailError}
              </Typography>
            )}
          </Box>

          {/* Password Field */}
          <Box>
            <Typography variant="body2" sx={{ mb: 1, color: "#ABABAB" }}>
              Password :
            </Typography>
            <TextField
              fullWidth
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) setPasswordError("");
                if (authError) setAuthError("");
              }}
              placeholder="Please Enter Your Password"
              sx={getInputSx(Boolean(passwordError))}
            />
            {passwordError && (
              <Typography sx={{ color: "#F66066", fontSize: "0.75rem", mt: 1 }}>
                {passwordError}
              </Typography>
            )}
          </Box>

          {authError && (
            <Typography
              sx={{
                color: "#F66066",
                fontSize: "0.85rem",
                textAlign: "center",
              }}
            >
              {authError}
            </Typography>
          )}

          {/* Register Button */}
          <Button
            type="submit"
            fullWidth
            disabled={isSubmitting}
            variant="contained"
            sx={{
              mt: { xs: 0.5, sm: 1 },
              pt: { xs: 0, sm: "13px" },
              pb: { xs: 0, sm: "15px" },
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
            {isSubmitting ? "Creating Account..." : "Register"}
          </Button>

          {/* Login Link */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              color: "#ABABAB",
              mt: 1,
              fontWeight: 700,
              fontSize: { xs: "14px", sm: "16px" },
            }}
          >
            Have An Account?{" "}
            <Link
              component={RouterLink}
              to="/login"
              underline="hover"
              sx={{ color: "#1D8D94", fontWeight: 600 }}
            >
              Login
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};
