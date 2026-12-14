import { Box, Button, Container } from "@mui/material";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import dashboardIcon from "../../assets/dashboardIcon.svg";
import profileIcon from "../../assets/profileIcon.svg";
import partnerIcon from "../../assets/partnerIcon.svg";
import exitIcon from "../../assets/exitIcon.svg";
import { useAuth } from "../../context/AuthContext";

export const DashboardLayout = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Container maxWidth="lg" sx={{ display: "flex", py: { xs: 3, md: 5 } }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: { xs: 2.5, md: 3 },
          width: "100%",
          alignItems: { xs: "stretch", md: "flex-start" },
        }}
      >
        {/* Side / Top Navigation Menu */}
        <Box
          component="nav"
          aria-label="Dashboard navigation"
          sx={{
            flexShrink: 0,
            width: { xs: "100%", md: "270px" },
            display: { xs: "grid", sm: "flex" },
            gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "none" },
            flexDirection: { sm: "row", md: "column" },
            alignItems: { md: "flex-start" },
            background: "#2A3342",
            borderRadius: { xs: "16px", md: "20px" },
            p: { xs: 1.5, md: 0 },
            pl: { md: "25px" },
            py: { md: "30px" },
            gap: { xs: 1.5, md: 5 },
            color: "#ABABAB",
            "& > a, & > button": {
              flex: { sm: 1, md: "none" },
              minWidth: 0,
            },
          }}
        >
          <NavLink to="/dashboard" end style={{ textDecoration: "none" }}>
            {({ isActive }) => (
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: {
                    xs: "flex-start",
                    sm: "center",
                    md: "flex-start",
                  },
                  gap: { xs: 1, md: 1.5 },
                  px: { xs: 1.5, sm: 1, md: 0 },
                  py: { xs: 1.2, md: 0 },
                  borderRadius: { xs: "10px", md: 0 },
                  bgcolor: {
                    xs: isActive ? "#242C39" : "rgba(36, 44, 57, 0.45)",
                    md: "transparent",
                  },
                  color: isActive ? "#FFFFFF" : "#ABABAB",
                  fontSize: { xs: "14px", md: "16px" },
                  fontWeight: isActive ? 600 : 400,
                  whiteSpace: "nowrap",
                  transition: "background-color 0.2s, color 0.2s",
                }}
              >
                <img
                  src={dashboardIcon}
                  alt=""
                  style={{
                    filter: "brightness(0) invert(1)",
                    opacity: isActive ? 1 : 0.6,
                  }}
                />
                Dashboard
              </Box>
            )}
          </NavLink>

          <NavLink to="/dashboard/profile" style={{ textDecoration: "none" }}>
            {({ isActive }) => (
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: {
                    xs: "flex-start",
                    sm: "center",
                    md: "flex-start",
                  },
                  gap: { xs: 1, md: 1.5 },
                  px: { xs: 1.5, sm: 1, md: 0 },
                  py: { xs: 1.2, md: 0 },
                  borderRadius: { xs: "10px", md: 0 },
                  bgcolor: {
                    xs: isActive ? "#242C39" : "rgba(36, 44, 57, 0.45)",
                    md: "transparent",
                  },
                  color: isActive ? "#FFFFFF" : "#ABABAB",
                  fontSize: { xs: "14px", md: "16px" },
                  fontWeight: isActive ? 600 : 400,
                  whiteSpace: "nowrap",
                  transition: "background-color 0.2s, color 0.2s",
                }}
              >
                <img
                  src={profileIcon}
                  alt=""
                  style={{
                    filter: "brightness(0) invert(1)",
                    opacity: isActive ? 1 : 0.6,
                  }}
                />
                Profile
              </Box>
            )}
          </NavLink>

          <NavLink to="/dashboard/partner" style={{ textDecoration: "none" }}>
            {({ isActive }) => (
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: {
                    xs: "flex-start",
                    sm: "center",
                    md: "flex-start",
                  },
                  gap: { xs: 1, md: 1.5 },
                  px: { xs: 1.5, sm: 1, md: 0 },
                  py: { xs: 1.2, md: 0 },
                  borderRadius: { xs: "10px", md: 0 },
                  bgcolor: {
                    xs: isActive ? "#242C39" : "rgba(36, 44, 57, 0.45)",
                    md: "transparent",
                  },
                  color: isActive ? "#FFFFFF" : "#ABABAB",
                  fontSize: { xs: "14px", md: "16px" },
                  fontWeight: isActive ? 600 : 400,
                  whiteSpace: "nowrap",
                  transition: "background-color 0.2s, color 0.2s",
                }}
              >
                <img
                  src={partnerIcon}
                  alt=""
                  style={{
                    filter: "brightness(0) invert(1)",
                    opacity: isActive ? 1 : 0.6,
                  }}
                />
                Partner program
              </Box>
            )}
          </NavLink>

          <Button
            onClick={handleLogout}
            sx={{
              width: "100%",
              color: "#ABABAB",
              textTransform: "none",
              justifyContent: {
                xs: "flex-start",
                sm: "center",
                md: "flex-start",
              },
              px: { xs: 1.5, sm: 1, md: 0 },
              py: { xs: 1.2, md: 0 },
              borderRadius: { xs: "10px", md: 0 },
              bgcolor: { xs: "rgba(36, 44, 57, 0.45)", md: "transparent" },
              minWidth: 0,
              fontSize: { xs: "14px", md: "16px" },
              fontWeight: 400,
              gap: { xs: 1, md: 1.5 },
              whiteSpace: "nowrap",
              "&:hover": {
                color: "#FFFFFF",
                bgcolor: { xs: "#242C39", md: "transparent" },
              },
            }}
          >
            <img
              src={exitIcon}
              alt=""
              style={{
                filter: "brightness(0) invert(1)",
                opacity: 0.6,
              }}
            />
            Exit
          </Button>
        </Box>

        {/* Main Content */}
        <Box sx={{ flex: 1, minWidth: 0, width: "100%" }}>
          <Outlet />
        </Box>
      </Box>
    </Container>
  );
};
