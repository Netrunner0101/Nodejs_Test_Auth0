import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

function LoginPage() {
  const { loginWithRedirect } = useAuth0();

  return (
    <div style={styles.container}>
      <div style={styles.leftPanel}>
        <div style={styles.overlay}>
          <h1 style={styles.schoolName}>IFOSUP</h1>
          <p style={styles.schoolTagline}>Institut de Formation Superieure</p>
          <div style={styles.features}>
            <div style={styles.feature}>
              <span style={styles.featureIcon}>&#128218;</span>
              <span>Access your courses anytime</span>
            </div>
            <div style={styles.feature}>
              <span style={styles.featureIcon}>&#128200;</span>
              <span>Track your academic progress</span>
            </div>
            <div style={styles.feature}>
              <span style={styles.featureIcon}>&#128101;</span>
              <span>Connect with classmates</span>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.rightPanel}>
        <div style={styles.loginCard}>
          <div style={styles.logoCircle}>
            <span style={styles.logoText}>IF</span>
          </div>
          <h2 style={styles.welcomeTitle}>Welcome Back</h2>
          <p style={styles.welcomeSubtitle}>
            Sign in to access the IFOSUP student portal
          </p>

          <button
            onClick={() => loginWithRedirect()}
            style={styles.loginButton}
            onMouseOver={(e) => {
              e.target.style.background = "#4f46e5";
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 24px rgba(99, 102, 241, 0.4)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "#6366f1";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 16px rgba(99, 102, 241, 0.3)";
            }}
          >
            Sign In with Auth0
          </button>

          <div style={styles.divider}>
            <span style={styles.dividerLine}></span>
            <span style={styles.dividerText}>INFO</span>
            <span style={styles.dividerLine}></span>
          </div>

          <p style={styles.restrictionNotice}>
            &#128274; Access restricted to <strong>@ifosup.com</strong> email addresses only
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
  },
  leftPanel: {
    flex: 1,
    background: "linear-gradient(135deg, #1e1b4b 0%, #3730a3 50%, #6366f1 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "3rem",
    position: "relative",
  },
  overlay: {
    color: "#fff",
    maxWidth: "450px",
  },
  schoolName: {
    fontSize: "3.5rem",
    fontWeight: 700,
    marginBottom: "0.5rem",
    letterSpacing: "2px",
  },
  schoolTagline: {
    fontSize: "1.1rem",
    opacity: 0.85,
    marginBottom: "3rem",
    fontWeight: 300,
  },
  features: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  feature: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    fontSize: "1.05rem",
    opacity: 0.9,
  },
  featureIcon: {
    fontSize: "1.5rem",
  },
  rightPanel: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "3rem",
    background: "#f8fafc",
  },
  loginCard: {
    background: "#fff",
    borderRadius: "20px",
    padding: "3rem",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 4px 32px rgba(0, 0, 0, 0.06)",
    textAlign: "center",
  },
  logoCircle: {
    width: "72px",
    height: "72px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 1.5rem",
  },
  logoText: {
    color: "#fff",
    fontSize: "1.5rem",
    fontWeight: 700,
  },
  welcomeTitle: {
    fontSize: "1.75rem",
    fontWeight: 700,
    color: "#1a1a2e",
    marginBottom: "0.5rem",
  },
  welcomeSubtitle: {
    color: "#64748b",
    fontSize: "0.95rem",
    marginBottom: "2rem",
    lineHeight: 1.5,
  },
  loginButton: {
    width: "100%",
    padding: "14px 24px",
    fontSize: "1rem",
    fontWeight: 600,
    color: "#fff",
    background: "#6366f1",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 4px 16px rgba(99, 102, 241, 0.3)",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    margin: "1.5rem 0",
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    background: "#e2e8f0",
  },
  dividerText: {
    color: "#94a3b8",
    fontSize: "0.75rem",
    fontWeight: 600,
    letterSpacing: "1px",
  },
  restrictionNotice: {
    color: "#64748b",
    fontSize: "0.85rem",
    lineHeight: 1.5,
  },
};

export default LoginPage;
