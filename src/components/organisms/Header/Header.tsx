import { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Link,
  Toolbar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link as RouterLink, NavLink } from "react-router-dom";
import { Logo } from "../../atoms/Logo";
import { ITEMS } from "../../../constants/navigation";
import { useAuth } from "../../../context/AuthContext";

const UserAvatarIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 20C7.15742 17.7299 9.27709 16 12 16C14.7019 16 16.8331 17.7584 18 20M14.3333 10.4444C14.3333 11.7945 13.2389 12.8889 11.8889 12.8889C10.5389 12.8889 9.44444 11.7945 9.44444 10.4444C9.44444 9.09442 10.5389 8 11.8889 8C13.2389 8 14.3333 9.09442 14.3333 10.4444ZM12 21C8.25027 21 6.3754 21 5.06107 20.0451C4.6366 19.7367 4.26331 19.3634 3.95491 18.9389C3 17.6246 3 15.7497 3 12C3 8.25027 3 6.3754 3.95491 5.06107C4.26331 4.6366 4.6366 4.26331 5.06107 3.95491C6.3754 3 8.25027 3 12 3C15.7497 3 17.6246 3 18.9389 3.95491C19.3634 4.26331 19.7367 4.6366 20.0451 5.06107C21 6.3754 21 8.25027 21 12C21 15.7497 21 17.6246 20.0451 18.9389C19.7367 19.3634 19.3634 19.7367 18.9389 20.0451C17.6246 21 15.7497 21 12 21Z"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke="#E4E4E4"
    />
  </svg>
);

export const Header = () => {
  const { user, isAuthenticated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCloseDrawer = () => setMobileOpen(false);

  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ py: 2 }}>
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            justifyContent: "space-between",
          }}
        >
          <Logo />

          {/* منوی دسکتاپ */}
          <Box
            component="nav"
            aria-label="Main navigation"
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 4,
            }}
          >
            {ITEMS.map((item) => (
              <Link
                key={item.path}
                component={NavLink}
                to={item.path}
                end={item.path === "/"}
                underline="none"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "text.secondary",
                  fontWeight: 500,
                  transition: "color 0.2s",
                  "&:hover": {
                    color: "#E4E4E4",
                  },
                  "&.active": {
                    color: "#E4E4E4",
                    fontWeight: 700,
                    "&::before": {
                      content: '""',
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      bgcolor: "#40A578",
                      display: "inline-block",
                    },
                  },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Box>

          {/* دکمه کاربر در دسکتاپ */}
          <Button
            component={RouterLink}
            to={isAuthenticated ? "/dashboard" : "/login"}
            variant="text"
            sx={{
              display: { xs: "none", md: "flex" },
              gap: "5px",
              color: "#E4E4E4",
              textTransform: "none",
              fontWeight: 500,
            }}
          >
            <UserAvatarIcon />
            {user ? user.name : "Login / Register"}
          </Button>

          {/* کنترل‌های نسخه موبایل */}
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              alignItems: "center",
              gap: 1,
            }}
          >
            <IconButton
              component={RouterLink}
              to={isAuthenticated ? "/dashboard" : "/login"}
              aria-label="User account"
              sx={{ color: "#E4E4E4" }}
            >
              <UserAvatarIcon />
            </IconButton>

            <IconButton
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              sx={{
                color: "#E4E4E4",
                bgcolor: "#2A3342",
                borderRadius: "10px",
                p: 1,
              }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* منوی کشویی موبایل */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleCloseDrawer}
        slotProps={{
          paper: {
            sx: {
              width: 270,
              bgcolor: "#1E2534",
              color: "#E4E4E4",
              p: 3,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            },
          },
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Logo />
            <IconButton
              onClick={handleCloseDrawer}
              aria-label="Close navigation menu"
              sx={{ color: "#ABABAB" }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", mb: 3 }} />

          <Box
            component="nav"
            aria-label="Mobile navigation"
            sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
          >
            {ITEMS.map((item) => (
              <Link
                key={item.path}
                component={NavLink}
                to={item.path}
                end={item.path === "/"}
                onClick={handleCloseDrawer}
                underline="none"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "text.secondary",
                  fontSize: "1rem",
                  fontWeight: 500,
                  py: 0.5,
                  "&:hover": {
                    color: "#E4E4E4",
                  },
                  "&.active": {
                    color: "#E4E4E4",
                    fontWeight: 700,
                    "&::before": {
                      content: '""',
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      bgcolor: "#40A578",
                      display: "inline-block",
                    },
                  },
                }}
              >
                {item.label}
              </Link>
            ))}
          </Box>
        </Box>

        <Box>
          <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", mb: 2.5 }} />
          <Button
            component={RouterLink}
            to={isAuthenticated ? "/dashboard" : "/login"}
            onClick={handleCloseDrawer}
            fullWidth
            variant="contained"
            sx={{
              bgcolor: "#1D8D94",
              color: "#FFFFFF",
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "10px",
              py: 1.3,
              display: "flex",
              gap: 1,
              "&:hover": {
                bgcolor: "#17767c",
              },
            }}
          >
            <UserAvatarIcon />
            {user ? user.name : "Login / Register"}
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
};