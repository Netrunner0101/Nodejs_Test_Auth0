import React from "react";
import { Routes, Route } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import LoginPage from "./pages/LoginPage";
import LandingPage from "./pages/LandingPage";

function App() {
  const { isAuthenticated, isLoading, user, logout } = useAuth0();

  if (isLoading) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "1.2rem",
        color: "#6366f1",
      }}>
        Loading...
      </div>
    );
  }

  // Check domain restriction after authentication
  if (isAuthenticated && user) {
    const email = user.email || "";
    if (!email.endsWith("@ifosup.com")) {
      return (
        <div style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          textAlign: "center",
          padding: "2rem",
        }}>
          <div style={{
            background: "#fff",
            borderRadius: "16px",
            padding: "3rem",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            maxWidth: "480px",
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>&#9888;</div>
            <h2 style={{ color: "#ef4444", marginBottom: "1rem" }}>Access Denied</h2>
            <p style={{ color: "#64748b", marginBottom: "1.5rem", lineHeight: 1.6 }}>
              Only <strong>@ifosup.com</strong> email addresses are allowed to access this portal.
              You signed in with <strong>{email}</strong>.
            </p>
            <button
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
              style={{
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "12px 32px",
                fontSize: "1rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Sign Out
            </button>
          </div>
        </div>
      );
    }

    return <LandingPage />;
  }

  return (
    <Routes>
      <Route path="*" element={<LoginPage />} />
    </Routes>
  );
}

export default App;
