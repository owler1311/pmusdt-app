import { useState } from "react";
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  InputBase,
  Typography,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";

export const ProfilePage = () => {
  const { user } = useAuth();

  const [name, setName] = useState(user?.name ?? "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg("Please enter your name");
      return;
    }

    if (password && password.length < 6) {
      setErrorMsg("Password must be at least 6 characters");
      return;
    }

    const updates: {
      data?: { full_name: string };
      password?: string;
    } = {};

    if (trimmedName !== user?.name) {
      updates.data = { full_name: trimmedName };
    }

    if (password) {
      updates.password = password;
    }

    if (!updates.data && !updates.password) {
      setSuccessMsg("No changes detected.");
      return;
    }

    setIsSubmitting(true);
    const { error } = await supabase.auth.updateUser(updates);
    setIsSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setPassword("");
    setSuccessMsg("Profile updated successfully!");
  };

  return (
    <Box
      sx={{
        bgcolor: "#2A3342",
        borderRadius: { xs: "16px", md: "20px" },
        p: { xs: 2.5, sm: 4 },
        width: "100%",
        minHeight: { xs: "auto", md: "500px" },
      }}
    >
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit}
        sx={{
          width: "100%",
          maxWidth: "460px",
          mx: "auto",
          pt: { xs: 1.5, sm: 4 },
        }}
      >
        <Typography
          component="h1"
          sx={{
            color: "white",
            fontSize: { xs: "20px", sm: "24px" },
            fontWeight: 600,
            mb: { xs: 3, sm: 4 },
          }}
        >
          Edit Profile
        </Typography>

        {/* Name Field */}
        <Box sx={{ mb: 2.5 }}>
          <Typography
            component="label"
            htmlFor="name"
            sx={{
              display: "block",
              color: "#ABABAB",
              fontSize: "14px",
              mb: 1,
            }}
          >
            Name :
          </Typography>
          <InputBase
            id="name"
            fullWidth
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errorMsg) setErrorMsg("");
              if (successMsg) setSuccessMsg("");
            }}
            placeholder="Please enter your name"
            sx={{
              bgcolor: "#242c39",
              color: "white",
              borderRadius: "10px",
              px: 2,
              height: { xs: 48, sm: 52 },
              fontSize: "14px",
              width: "100%",
              "& input::placeholder": {
                color: "#ABABAB",
                opacity: 1,
              },
            }}
          />
        </Box>

        {/* Email Field (Read-only) */}
        <Box sx={{ mb: 2.5 }}>
          <Typography
            component="label"
            htmlFor="email"
            sx={{
              display: "block",
              color: "#ABABAB",
              fontSize: "14px",
              mb: 1,
            }}
          >
            Email :
          </Typography>
          <InputBase
            id="email"
            type="email"
            fullWidth
            readOnly
            value={user?.email ?? ""}
            sx={{
              bgcolor: "#242c39",
              color: "#ABABAB",
              borderRadius: "10px",
              px: 2,
              height: { xs: 48, sm: 52 },
              fontSize: "14px",
              width: "100%",
              "& input": {
                cursor: "not-allowed",
              },
            }}
          />
        </Box>

        {/* Password Field */}
        <Box sx={{ mb: 2.5 }}>
          <Typography
            component="label"
            htmlFor="password"
            sx={{
              display: "block",
              color: "#ABABAB",
              fontSize: "14px",
              mb: 1,
            }}
          >
            Password :
          </Typography>
          <InputBase
            id="password"
            fullWidth
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errorMsg) setErrorMsg("");
              if (successMsg) setSuccessMsg("");
            }}
            placeholder="New password (leave empty to keep current)"
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword((prev) => !prev)}
                  edge="end"
                  sx={{ color: "#ABABAB" }}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            sx={{
              bgcolor: "#242c39",
              color: "white",
              borderRadius: "10px",
              px: 2,
              height: { xs: 48, sm: 52 },
              fontSize: "14px",
              width: "100%",
              "& input::placeholder": {
                color: "#ABABAB",
                opacity: 1,
              },
            }}
          />
        </Box>

        {errorMsg && (
          <Typography
            sx={{
              color: "#F66066",
              fontSize: "0.85rem",
              textAlign: "center",
              mb: 2,
            }}
          >
            {errorMsg}
          </Typography>
        )}

        {successMsg && (
          <Typography
            sx={{
              color: "#40A578",
              fontSize: "0.85rem",
              textAlign: "center",
              mb: 2,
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
            mb: { xs: 2, sm: 15 },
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
          {isSubmitting ? "Saving..." : "Confirm"}
        </Button>
      </Box>
    </Box>
  );
};
