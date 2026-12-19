import { Routes, Route } from "react-router-dom";
import { Header } from "./components/organisms/Header";
import { LoginPage } from "./pages/LoginPage";
import { Footer } from "./components/organisms/Footer";
import { Box } from "@mui/material";
import { RegisterPage } from "./pages/RegisterPage";
import { ForgotPage } from "./pages/ForgotPage";
import { ExchangePage } from "./pages/ExchangePage";
import { DashboardLayout } from "./components/templates/DashboardLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { ProfilePage } from "./pages/ProfilePage";
import { PartnerPage } from "./pages/PartnerPage";
import { ContactPage } from "./pages/ContactPage";
import { AboutPage } from "./pages/AboutPage";
import { FaqPage } from "./pages/FaqPage";
import { ChangePasswordPage } from "./pages/ChangePasswordPage";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/atoms/ProtectedRoute";
import { NotFoundPage } from "./pages/NotFoundPage";

function App() {
  return (
    <AuthProvider>
      <Box
        sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
      >
        <Header />
        <Routes>
          <Route path="/about" element={<AboutPage />} />
          <Route path="/change-password" element={<ChangePasswordPage />} />
          <Route path="/Faq" element={<FaqPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/forgot" element={<ForgotPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ExchangePage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="partner" element={<PartnerPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </Box>
    </AuthProvider>
  );
}

export default App;
