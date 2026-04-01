import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

function LandingPage() {
  const { user, logout } = useAuth0();

  return (
    <div style={styles.wrapper}>
      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navInner}>
          <div style={styles.navBrand}>
            <div style={styles.navLogo}>IF</div>
            <span style={styles.navTitle}>IFOSUP</span>
          </div>
          <div style={styles.navRight}>
            <div style={styles.userInfo}>
              {user.picture && (
                <img src={user.picture} alt="avatar" style={styles.avatar} />
              )}
              <span style={styles.userName}>{user.name || user.email}</span>
            </div>
            <button
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
              style={styles.logoutBtn}
              onMouseOver={(e) => (e.target.style.background = "#ef4444")}
              onMouseOut={(e) => (e.target.style.background = "#f43f5e")}
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            Welcome to <span style={styles.highlight}>IFOSUP</span>
          </h1>
          <p style={styles.heroSubtitle}>
            Institut de Formation Superieure — Empowering students with
            industry-ready skills in IT, business, and technology since 1985.
          </p>
        </div>
      </header>

      {/* Stats */}
      <section style={styles.statsSection}>
        <div style={styles.statsGrid}>
          {[
            { value: "2,500+", label: "Students Enrolled" },
            { value: "85+", label: "Expert Instructors" },
            { value: "40+", label: "Programs Offered" },
            { value: "95%", label: "Employment Rate" },
          ].map((stat) => (
            <div key={stat.label} style={styles.statCard}>
              <div style={styles.statValue}>{stat.value}</div>
              <div style={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Our Programs</h2>
        <div style={styles.cardsGrid}>
          {[
            {
              icon: "\uD83D\uDCBB",
              title: "Computer Science",
              desc: "Full-stack development, cloud computing, cybersecurity, and AI/ML fundamentals.",
            },
            {
              icon: "\uD83D\uDCC8",
              title: "Business Administration",
              desc: "Management, marketing, finance, and entrepreneurship with real-world projects.",
            },
            {
              icon: "\uD83C\uDFA8",
              title: "Digital Design",
              desc: "UX/UI design, graphic design, motion graphics, and brand identity creation.",
            },
            {
              icon: "\uD83C\uDF10",
              title: "Networking & Systems",
              desc: "Network infrastructure, system administration, DevOps, and cloud architecture.",
            },
            {
              icon: "\uD83D\uDCCA",
              title: "Data Analytics",
              desc: "Data science, business intelligence, statistical analysis, and visualization.",
            },
            {
              icon: "\uD83D\uDD12",
              title: "Cybersecurity",
              desc: "Ethical hacking, security audits, compliance frameworks, and incident response.",
            },
          ].map((program) => (
            <div key={program.title} style={styles.card}>
              <div style={styles.cardIcon}>{program.icon}</div>
              <h3 style={styles.cardTitle}>{program.title}</h3>
              <p style={styles.cardDesc}>{program.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Events */}
      <section style={{ ...styles.section, background: "#f8fafc" }}>
        <h2 style={styles.sectionTitle}>Upcoming Events</h2>
        <div style={styles.eventsGrid}>
          {[
            {
              date: "Apr 15",
              title: "Open Day - Campus Tour",
              time: "10:00 AM - 4:00 PM",
            },
            {
              date: "Apr 22",
              title: "Tech Talk: AI in Education",
              time: "2:00 PM - 3:30 PM",
            },
            {
              date: "May 05",
              title: "Student Hackathon 2026",
              time: "9:00 AM - 9:00 PM",
            },
            {
              date: "May 18",
              title: "Career Fair & Networking",
              time: "11:00 AM - 5:00 PM",
            },
          ].map((event) => (
            <div key={event.title} style={styles.eventCard}>
              <div style={styles.eventDate}>{event.date}</div>
              <div>
                <div style={styles.eventTitle}>{event.title}</div>
                <div style={styles.eventTime}>{event.time}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div>
            <div style={styles.footerBrand}>IFOSUP</div>
            <p style={styles.footerText}>
              Institut de Formation Superieure<br />
              Rue de la Science 42, 1000 Brussels, Belgium
            </p>
          </div>
          <div style={styles.footerText}>
            &copy; 2026 IFOSUP. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "#fff",
  },
  nav: {
    background: "#fff",
    borderBottom: "1px solid #e2e8f0",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  navInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0.75rem 2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  navBrand: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  navLogo: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 700,
    fontSize: "0.9rem",
  },
  navTitle: {
    fontSize: "1.25rem",
    fontWeight: 700,
    color: "#1e1b4b",
  },
  navRight: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  avatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
  },
  userName: {
    fontSize: "0.9rem",
    fontWeight: 500,
    color: "#475569",
  },
  logoutBtn: {
    padding: "8px 20px",
    background: "#f43f5e",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "0.85rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.2s",
  },
  hero: {
    background: "linear-gradient(135deg, #1e1b4b 0%, #3730a3 50%, #6366f1 100%)",
    padding: "6rem 2rem",
    textAlign: "center",
  },
  heroContent: {
    maxWidth: "700px",
    margin: "0 auto",
  },
  heroTitle: {
    fontSize: "3rem",
    fontWeight: 700,
    color: "#fff",
    marginBottom: "1rem",
  },
  highlight: {
    background: "linear-gradient(90deg, #c4b5fd, #a78bfa)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  heroSubtitle: {
    fontSize: "1.15rem",
    color: "rgba(255,255,255,0.85)",
    lineHeight: 1.7,
  },
  statsSection: {
    padding: "3rem 2rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "1.5rem",
  },
  statCard: {
    textAlign: "center",
    padding: "2rem",
    borderRadius: "16px",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
  },
  statValue: {
    fontSize: "2rem",
    fontWeight: 700,
    color: "#6366f1",
    marginBottom: "0.25rem",
  },
  statLabel: {
    fontSize: "0.9rem",
    color: "#64748b",
  },
  section: {
    padding: "4rem 2rem",
  },
  sectionTitle: {
    fontSize: "2rem",
    fontWeight: 700,
    textAlign: "center",
    marginBottom: "2.5rem",
    color: "#1e1b4b",
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1.5rem",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  card: {
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "2rem",
    transition: "box-shadow 0.2s",
  },
  cardIcon: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
  },
  cardTitle: {
    fontSize: "1.15rem",
    fontWeight: 600,
    color: "#1e1b4b",
    marginBottom: "0.5rem",
  },
  cardDesc: {
    color: "#64748b",
    fontSize: "0.9rem",
    lineHeight: 1.6,
  },
  eventsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    maxWidth: "700px",
    margin: "0 auto",
  },
  eventCard: {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
    background: "#fff",
    borderRadius: "12px",
    padding: "1.25rem 1.5rem",
    border: "1px solid #e2e8f0",
  },
  eventDate: {
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    color: "#fff",
    fontWeight: 700,
    fontSize: "0.85rem",
    padding: "0.5rem 1rem",
    borderRadius: "8px",
    minWidth: "70px",
    textAlign: "center",
  },
  eventTitle: {
    fontWeight: 600,
    color: "#1e1b4b",
    marginBottom: "0.25rem",
  },
  eventTime: {
    color: "#64748b",
    fontSize: "0.85rem",
  },
  footer: {
    background: "#1e1b4b",
    color: "#fff",
    padding: "2.5rem 2rem",
  },
  footerInner: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerBrand: {
    fontSize: "1.5rem",
    fontWeight: 700,
    marginBottom: "0.5rem",
  },
  footerText: {
    color: "rgba(255,255,255,0.6)",
    fontSize: "0.85rem",
    lineHeight: 1.6,
  },
};

export default LandingPage;
