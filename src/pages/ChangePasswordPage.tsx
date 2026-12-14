import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export const ChangePasswordPage = () => {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasRecoverySession, setHasRecoverySession] = useState<boolean | null>(
    null,
  );

  useEffect(() => {
    let isMounted = true;
    const hasAuthParams =
      window.location.search.includes("code=") ||
      window.location.hash.includes("access_token=");

    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!isMounted) return;

      if (session) {
        setHasRecoverySession(true);
      } else if (!hasAuthParams) {
        setHasRecoverySession(false);
      }
    };

    void checkSession();

    const fallbackTimer = hasAuthParams
      ? setTimeout(() => {
          if (isMounted) {
            setHasRecoverySession((prev) => (prev === true ? true : false));
          }
        }, 3000)
      : undefined;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!isMounted) return;
      if (event === "PASSWORD_RECOVERY" || Boolean(session)) {
        setHasRecoverySession(true);
      }
    });

    return () => {
      isMounted = false;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (!newPassword || !repeatPassword) {
      setError("Please fill in both password fields.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== repeatPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });
    setIsSubmitting(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setSuccessMsg("Password updated successfully! Redirecting to login...");
    await supabase.auth.signOut();

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  const inputStyles = {
    "& .MuiOutlinedInput-root": {
      bgcolor: "#242C39",
      borderRadius: "10px",
      color: "white",
      fontSize: "14px",
      "& fieldset": {
        border: "none",
      },
      "& input": {
        py: 1.8,
        px: 2,
      },
      "& input::placeholder": {
        color: "white",
        opacity: 1,
        fontWeight: 600,
        fontSize: "13px",
      },
    },
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: { xs: 4, sm: 6 },
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: "100%",
          maxWidth: "480px",
          bgcolor: "#2A3342",
          borderRadius: { xs: "20px", sm: "24px" },
          px: { xs: 3, sm: 5 },
          py: { xs: 4, sm: 5.5 },
        }}
      >
        {/* تیتر گرادینتی Change Password */}
        <Typography
          sx={{
            fontSize: { xs: "24px", sm: "32px" },
            fontWeight: 700,
            textAlign: "center",
            width: "fit-content",
            mx: "auto",
            background: "linear-gradient(90deg, #1D8D94 0%, #91D2A3 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: { xs: 3, sm: 4 },
          }}
        >
          Change Password
        </Typography>

        {hasRecoverySession === false ? (
          <Box sx={{ textAlign: "center", py: 2 }}>
            <Typography
              sx={{
                color: "#F66066",
                fontSize: "14px",
                mb: 2.5,
                lineHeight: 1.7,
              }}
            >
              This password reset link is invalid or has expired. Please request
              a new link.
            </Typography>
            <Link
              component={RouterLink}
              to="/forgot"
              underline="hover"
              sx={{ color: "#1D8D94", fontWeight: 700, fontSize: "15px" }}
            >
              Back to Forgot Password
            </Link>
          </Box>
        ) : (
          <>
            {/* فیلد New Password */}
            <Box sx={{ mb: 3 }}>
              <Typography
                sx={{
                  color: "#ABABAB",
                  fontSize: "12px",
                  fontWeight: 700,
                  mb: 1,
                }}
              >
                New Password :
              </Typography>
              <TextField
                fullWidth
                type={showNewPassword ? "text" : "password"}
                placeholder="Please Enter Your Password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (error) setError("");
                }}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowNewPassword((prev) => !prev)}
                          edge="end"
                          sx={{ color: "#ABABAB" }}
                        >
                          {showNewPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
                sx={inputStyles}
              />
            </Box>

            {/* فیلد Repeat New Password */}
            <Box sx={{ mb: error || successMsg ? 2 : 4 }}>
              <Typography
                sx={{
                  color: "#ABABAB",
                  fontSize: "12px",
                  fontWeight: 700,
                  mb: 1,
                }}
              >
                Repeat New Password :
              </Typography>
              <TextField
                fullWidth
                type={showRepeatPassword ? "text" : "password"}
                placeholder="Please Repeat Your Password"
                value={repeatPassword}
                onChange={(e) => {
                  setRepeatPassword(e.target.value);
                  if (error) setError("");
                }}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowRepeatPassword((prev) => !prev)}
                          edge="end"
                          sx={{ color: "#ABABAB" }}
                        >
                          {showRepeatPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
                sx={inputStyles}
              />
            </Box>

            {/* نمایش خطا */}
            {error && (
              <Typography
                sx={{
                  color: "#FF6B6B",
                  fontSize: "12px",
                  mb: 2.5,
                  textAlign: "center",
                }}
              >
                {error}
              </Typography>
            )}

            {/* نمایش پیام موفقیت */}
            {successMsg && (
              <Typography
                sx={{
                  color: "#40A578",
                  fontSize: "13px",
                  mb: 2.5,
                  textAlign: "center",
                }}
              >
                {successMsg}
              </Typography>
            )}

            {/* دکمه Confirm */}
            <Button
              type="submit"
              fullWidth
              disabled={isSubmitting}
              sx={{
                bgcolor: "#1D8D94",
                color: "white",
                textTransform: "none",
                fontSize: { xs: "15px", sm: "16px" },
                fontWeight: 700,
                height: "52px",
                borderRadius: "10px",
                boxShadow: "0px 4px 20px 0px rgba(29, 141, 148, 0.3)",
                mb: { xs: 1, sm: "20px" },
                "&:hover": {
                  bgcolor: "#17767C",
                  boxShadow: "0px 4px 20px 0px rgba(29, 141, 148, 0.45)",
                },
              }}
            >
              {isSubmitting ? "Updating..." : "Confirm"}
            </Button>
          </>
        )}
      </Box>
    </Container>
  );
};
