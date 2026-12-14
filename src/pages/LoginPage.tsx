import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useAuth } from "../context/AuthContext";

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [authError, setAuthError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");
    setAuthError("");

    let isValid = true;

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
      setPasswordError("The Password Is Incorrect");
      isValid = false;
    }

    if (!isValid) return;

    setIsSubmitting(true);
    const { error } = await login(email, password);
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
          Login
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

          {/* Password Field */}
          <Box>
            <Typography variant="body2" sx={{ mb: 1, color: "#ABABAB" }}>
              Password :
            </Typography>
            <TextField
              fullWidth
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) setPasswordError("");
                if (authError) setAuthError("");
              }}
              placeholder="Please Enter Your Password"
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                        sx={{
                          color: passwordError ? "#F66066" : "text.secondary",
                        }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                bgcolor: "#1E2534",
                borderRadius: 2,
                "& .MuiOutlinedInput-notchedOutline": {
                  border: passwordError ? "1px solid #F66066" : "none",
                },
                "& .MuiOutlinedInput-input": {
                  pt: { xs: "12px", sm: "13px" },
                  pb: { xs: "13px", sm: "15px" },
                  lineHeight: 1.4,
                  fontSize: { xs: "0.9rem", sm: "1rem" },
                },
                "& input::placeholder": {
                  color: "#FFFFFF",
                  opacity: 1,
                },
              }}
            />
            {passwordError && (
              <Typography sx={{ color: "#F66066", fontSize: "0.75rem", mt: 1 }}>
                {passwordError}
              </Typography>
            )}
          </Box>

          {/* Keep Me Login & Forgot Password */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 1,
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  sx={{
                    color: "text.secondary",
                    "&.Mui-checked": {
                      color: "#38B2AC",
                    },
                  }}
                />
              }
              label="Keep Me Login"
              sx={{
                color: "#ABABAB",
                mr: 0,
                "& .MuiFormControlLabel-label": {
                  fontSize: { xs: "0.82rem", sm: "1rem" },
                },
              }}
            />

            <Link
              component={RouterLink}
              to="/forgot"
              underline="always"
              sx={{
                color: "#1D8D94",
                fontSize: { xs: "0.8rem", sm: "0.875rem" },
              }}
            >
              Forgot Your Password?
            </Link>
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

          {/* Login Button */}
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
              "&:hover": {
                opacity: 0.9,
                boxShadow: "0px 0px 25px rgba(29, 141, 148, 0.7)",
              },
            }}
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>

          {/* Register Link */}
          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              color: "text.secondary",
              mt: 1,
              fontWeight: 700,
              fontSize: { xs: "14px", sm: "16px" },
            }}
          >
            Don&apos;t Have An Account?{" "}
            <Link
              component={RouterLink}
              to="/register"
              underline="hover"
              sx={{ color: "#1D8D94", fontWeight: 600 }}
            >
              Register
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};
