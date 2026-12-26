import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AuthProvider } from "./auth/AuthContext";
import Footer from "./components/Footer";
import Header from "./components/Header";
import AboutPage from "./pages/AboutPage";
import BookingPage from "./pages/BookingPage";
import BookingsPage from "./pages/BookingsPage";
import ContactsPage from "./pages/ContactsPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const pageName = pathname === "/"
      ? "Home"
      : pathname === "/about"
        ? "Our story"
        : pathname === "/booking"
          ? "Find a stay"
          : pathname === "/bookings"
            ? "My bookings & plans"
            : pathname === "/contacts"
              ? "Get in touch"
              : pathname === "/login"
                ? "Sign in"
                : pathname === "/register"
                  ? "Create an account"
                  : "Page not found";
    document.title = `${pageName} | Grandstay`;
  }, [pathname]);

  return null;
}

function SiteRoutes() {
  const { pathname } = useLocation();
  const isAuthPage = pathname === "/login" || pathname === "/register";

  return (
    <div className={isAuthPage ? "auth-layout" : undefined} data-theme="grandstay">
      <ScrollToTop />
      {!isAuthPage && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SiteRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
