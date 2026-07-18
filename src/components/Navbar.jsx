import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import BASE_URL from "../utils/constant";
import axios from 'axios';
import { removeuser } from "../utils/userslice";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);

  const logouthandler = async () => {
    try {
      await axios.post(BASE_URL + "/logout", {}, { withCredentials: true });
    } catch (err) {
      console.error("Logout error:", err.message);
    } finally {
      dispatch(removeuser());
      navigate("/login");
    }
  };

  return (
    <nav className="navbar-brand">
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          height: "68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <Link
          to="/"
          id="nav-logo"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "38px",
              height: "38px",
              background: "linear-gradient(135deg, #e94560, #533483)",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.2rem",
              boxShadow: "0 4px 15px rgba(233,69,96,0.4)",
            }}
            className="animate-heartbeat"
          >
            💻
          </div>
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "1.3rem",
              letterSpacing: "-0.02em",
            }}
          >
            <span className="glow-text">Dev</span>
            <span style={{ color: "#f0f4f8" }}>Tinder</span>
          </span>
        </Link>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          {[
            { label: "Explore", icon: "🔍", path: "/" },
            { label: "Connections", icon: "💝", path: "/connections" },
            { label: "Requests", icon: "📬", path: "/requests" },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.path}
              id={`nav-${item.label.toLowerCase()}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                borderRadius: "10px",
                textDecoration: "none",
                color: "var(--text-secondary)",
                fontSize: "0.88rem",
                fontWeight: 500,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(233,69,96,0.08)";
                e.currentTarget.style.color = "var(--text-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--text-secondary)";
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            id="nav-notifications"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              position: "relative",
              color: "var(--text-secondary)",
              fontSize: "1.1rem",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(233,69,96,0.08)";
              e.currentTarget.style.borderColor = "rgba(233,69,96,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
            }}
          >
            🔔
            <span
              style={{
                position: "absolute",
                top: "7px",
                right: "7px",
                width: "8px",
                height: "8px",
                background: "var(--brand-primary)",
                borderRadius: "50%",
                border: "1.5px solid var(--bg-dark)",
              }}
            />
          </button>

          <div style={{ position: "relative" }}>
            <button
              id="nav-avatar"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                padding: "2px",
                background: "linear-gradient(135deg, #e94560, #533483)",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={user?.photourl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.firstname || "devtinder"}&backgroundColor=b6e3f4`}
                alt="Profile"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "#1a1a2e",
                  objectFit: "cover",
                }}
              />
            </button>

            {dropdownOpen && (
              <div
                className="dropdown-menu animate-fadeIn"
                style={{
                  position: "absolute",
                  right: 0,
                  top: "calc(100% + 12px)",
                }}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <div
                  style={{
                    padding: "12px 14px 10px",
                    borderBottom: "1px solid rgba(255,255,255,0.07)",
                    marginBottom: "6px",
                  }}
                >
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: "0.92rem",
                      color: "var(--text-primary)",
                    }}
                  >
                    {user?.firstname ? `${user.firstname} ${user.lastname || ""}`.trim() : "Guest"}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    {user?.emailid || ""}
                  </div>
                </div>

                <button
                  id="dropdown-profile"
                  className="dropdown-item"
                  onClick={() => { navigate("/profile"); setDropdownOpen(false); }}
                >
                  <span>👤</span> My Profile
                  <span
                    style={{
                      marginLeft: "auto",
                      fontSize: "0.7rem",
                      background: "rgba(233,69,96,0.15)",
                      color: "#e94560",
                      padding: "2px 8px",
                      borderRadius: "6px",
                    }}
                  >
                    Edit
                  </span>
                </button>
                <button id="dropdown-connections" className="dropdown-item" onClick={() => { navigate('/connections'); setDropdownOpen(false); }}>
                  <span>💝</span> Connections
                </button>
                <button id="dropdown-requests" className="dropdown-item" onClick={() => { navigate('/requests'); setDropdownOpen(false); }}>
                  <span>📬</span> Requests
                </button>
                <button id="dropdown-premium" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  <span>⭐</span> Go Premium
                </button>

                <div
                  style={{
                    height: "1px",
                    background: "rgba(255,255,255,0.07)",
                    margin: "6px 0",
                  }}
                />

                <button
                  id="dropdown-logout"
                  className="dropdown-item danger"
                  onClick={logouthandler}
                >
                  <span>🚪</span> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
