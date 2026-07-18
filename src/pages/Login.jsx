import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userslice";
import BASE_URL from "../utils/constant";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [emailid, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(
        BASE_URL + '/login',
        { emailid, password },
        { withCredentials: true }
      );
      dispatch(addUser(res.data));
      navigate("/");
    }
    catch (err) {
      const msg = err?.response?.data?.message || err?.response?.data || "Invalid email or password.";
      setError(typeof msg === 'string' ? msg : "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  const handlesignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(BASE_URL + '/signup', {
        emailid,
        name,
        password
      }, { withCredentials: true });
      dispatch(addUser(res.data));
      navigate("/profile");
    } catch (err) {
      const msg = err?.response?.data?.message || err?.response?.data || "Signup failed.";
      setError(typeof msg === 'string' ? msg : "Signup failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div
        style={{
          position: "fixed",
          top: "10%",
          right: "10%",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(233,69,96,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: "5%",
          left: "5%",
          width: "350px",
          height: "350px",
          background: "radial-gradient(circle, rgba(83,52,131,0.12) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div className="login-card">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: "36px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              background: "linear-gradient(135deg, #e94560, #533483)",
              borderRadius: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.8rem",
              marginBottom: "16px",
              boxShadow: "0 8px 30px rgba(233,69,96,0.4)",
            }}
            className="animate-heartbeat"
          >
            💻
          </div>
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "1.8rem",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              marginBottom: "6px",
            }}
          >
            <span className="glow-text">Dev</span>
            <span style={{ color: "#f0f4f8" }}>Tinder</span>
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", textAlign: "center" }}>
            {isLogin ? "Welcome back! Find your dev match." : "Join 50k+ developers finding their perfect match."}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "14px",
            padding: "4px",
            marginBottom: "28px",
          }}
        >
          {["Sign In", "Sign Up"].map((tab, i) => {
            const active = (i === 0) === isLogin;
            return (
              <button
                key={tab}
                id={`tab-${tab.toLowerCase().replace(" ", "-")}`}
                onClick={() => setIsLogin(i === 0)}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: "0.88rem",
                  transition: "all 0.25s",
                  background: active
                    ? "linear-gradient(135deg, #e94560, #c11574)"
                    : "transparent",
                  color: active ? "white" : "var(--text-muted)",
                  boxShadow: active ? "0 4px 15px rgba(233,69,96,0.3)" : "none",
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <form onSubmit={isLogin ? handleSubmit : handlesignup} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {!isLogin && (
            <div className="animate-fadeInUp" style={{ animationDuration: "0.3s" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "7px",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                  letterSpacing: "0.02em",
                }}
              >
                Full Name
              </label>
              <input
                id="input-name"
                type="text"
                placeholder="Alex Johnson"
                className="input-brand"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "7px",
                fontSize: "0.82rem",
                fontWeight: 600,
                color: "var(--text-secondary)",
                letterSpacing: "0.02em",
              }}
            >
              Email Address
            </label>
            <input
              id="input-email"
              type="email"
              className="input-brand"
              value={emailid}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "7px",
              }}
            >
              <label
                style={{
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  color: "var(--text-secondary)",
                  letterSpacing: "0.02em",
                }}
              >
                Password
              </label>
              {isLogin && (
                <button
                  type="button"
                  style={{
                    background: "none",
                    border: "none",
                    color: "#e94560",
                    fontSize: "0.78rem",
                    cursor: "pointer",
                    fontWeight: 500,
                  }}
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div style={{ position: "relative" }}>
              <input
                id="input-password"
                type={showPass ? "text" : "password"}
                className="input-brand"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ paddingRight: "48px" }}
              />
              <button
                type="button"
                id="toggle-password"
                onClick={() => setShowPass(!showPass)}
                style={{
                  position: "absolute",
                  right: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--text-muted)",
                  fontSize: "1rem",
                  lineHeight: 1,
                }}
              >
                {showPass ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {error && (
            <div style={{
              background: "rgba(233,69,96,0.12)",
              border: "1px solid rgba(233,69,96,0.35)",
              borderRadius: "10px",
              padding: "10px 14px",
              color: "#e94560",
              fontSize: "0.83rem",
              fontWeight: 500,
            }}>
              ⚠️ {error}
            </div>
          )}

          <button
            id="submit-auth"
            type="submit"
            className="btn-brand"
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "8px",
              fontSize: "0.95rem",
              borderRadius: "12px",
              opacity: loading ? 0.8 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
            disabled={loading}
          >
            {loading ? (
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span
                  style={{
                    width: "18px",
                    height: "18px",
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderTopColor: "white",
                    borderRadius: "50%",
                    display: "inline-block",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                {isLogin ? "Signing in..." : "Creating account..."}
              </span>
            ) : (
              <span>{isLogin ? "Sign In →" : "Create Account →"}</span>
            )}
          </button>
        </form>

        <div className="divider-brand">
          <span>or continue with</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {[
            { label: "GitHub", icon: "🐙", id: "oauth-github" },
            { label: "Google", icon: "🔵", id: "oauth-google" },
          ].map((provider) => (
            <button
              key={provider.label}
              id={provider.id}
              type="button"
              className="btn-ghost-brand"
              style={{
                padding: "11px 16px",
                borderRadius: "12px",
                fontSize: "0.88rem",
                justifyContent: "center",
              }}
            >
              <span>{provider.icon}</span>
              <span>{provider.label}</span>
            </button>
          ))}
        </div>

        <p
          style={{
            marginTop: "24px",
            textAlign: "center",
            fontSize: "0.78rem",
            color: "var(--text-muted)",
          }}
        >
          By continuing, you agree to our{" "}
          <span style={{ color: "#e94560", cursor: "pointer" }}>Terms</span> &{" "}
          <span style={{ color: "#e94560", cursor: "pointer" }}>Privacy Policy</span>
        </p>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Login;
