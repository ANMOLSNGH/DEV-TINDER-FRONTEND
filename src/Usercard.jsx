import React, { useState } from "react";

const Usercard = ({ user }) => {
  const [liked, setLiked] = useState(false);
  const [passed, setPassed] = useState(false);
  const [superLiked, setSuperLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  // Destructure exactly as DB sends — all lowercase
  const { firstname, lastname, age, about, skills, photourl, gender } = user;

  const skillColors = [
    { bg: "rgba(244,63,94,0.15)", border: "rgba(244,63,94,0.35)", color: "#fb7185" },
    { bg: "rgba(139,92,246,0.15)", border: "rgba(139,92,246,0.35)", color: "#c084fc" },
    { bg: "rgba(6,182,212,0.15)", border: "rgba(6,182,212,0.35)", color: "#22d3ee" },
    { bg: "rgba(16,185,129,0.15)", border: "rgba(16,185,129,0.35)", color: "#34d399" },
    { bg: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.35)", color: "#fbbf24" },
  ];

  const handleLike = () => {
    setLiked(true);
    setTimeout(() => setLiked(false), 600);
  };
  const handlePass = () => {
    setPassed(true);
    setTimeout(() => setPassed(false), 600);
  };
  const handleSuperLike = () => {
    setSuperLiked(true);
    setTimeout(() => setSuperLiked(false), 800);
  };

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "16px" }}>
      <div style={{ position: "relative", width: "100%", maxWidth: "380px" }}>

        {/* Ambient glow behind the card */}
        <div
          style={{
            position: "absolute",
            inset: "-16px",
            borderRadius: "32px",
            opacity: 0.45,
            filter: "blur(32px)",
            background: "radial-gradient(ellipse at 50% 85%, rgba(233,69,96,0.5), rgba(83,52,131,0.35), transparent 70%)",
            zIndex: 0,
          }}
        />

        {/* ── Main Card ── */}
        <div
          className="animate-card"
          style={{
            position: "relative",
            zIndex: 1,
            borderRadius: "28px",
            overflow: "hidden",
            background: "linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
            border: "1px solid rgba(255,255,255,0.13)",
            boxShadow: "0 32px 64px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.1)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
        >

          {/* ── Photo Section ── */}
          <div style={{ position: "relative", height: "320px", overflow: "hidden" }}>

            {/* Shimmer placeholder while image loads */}
            {!imageLoaded && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(110deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.09) 50%, rgba(255,255,255,0.04) 75%)",
                }}
              />
            )}

            {/* Profile photo — optional: only renders if photourl exists */}
            {photourl && (
              <img
                src={photourl}
                alt={`${firstname} ${lastname}`}
                onLoad={() => setImageLoaded(true)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: imageLoaded ? 1 : 0,
                  transition: "opacity 0.4s ease, transform 0.7s ease",
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.06)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
            )}

            {/* Gradient overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, transparent 30%, rgba(7,11,20,0.5) 60%, rgba(7,11,20,0.93) 100%)",
              }}
            />

            {/* Name & location overlay on photo */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 20px 16px" }}>
              <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#f0f4f8", lineHeight: 1.1, margin: 0 }}>
                {firstname}{" "}
                <span style={{ color: "#e94560" }}>{lastname}</span>
                {/* optional: age may be missing */}
                {age && (
                  <span style={{ fontSize: "16px", fontWeight: 400, color: "rgba(240,244,248,0.55)", marginLeft: "6px" }}>
                    {age}
                  </span>
                )}
              </h2>
              {/* optional: gender may be missing */}
              {gender && (
                <p style={{ margin: "4px 0 0", fontSize: "12px", color: "rgba(240,244,248,0.5)" }}>
                  {gender}
                </p>
              )}
            </div>
          </div>

          {/* ── Card Body ── */}
          <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>

            {/* About — optional: may be missing */}
            {about && (
              <p style={{ fontSize: "13.5px", lineHeight: "1.6", color: "rgba(240,244,248,0.62)", margin: 0 }}>
                {about}
              </p>
            )}

            {/* Divider */}
            <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.09), transparent)" }} />

            {/* Skills — optional chaining: skills?.map won't crash if skills is undefined */}
            {skills?.length > 0 && (
              <div>
                <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(240,244,248,0.3)", marginBottom: "10px" }}>
                  Tech Stack
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {skills?.map((skill, i) => {
                    const c = skillColors[i % skillColors.length];
                    const isHovered = hoveredSkill === skill;
                    return (
                      <span
                        key={skill}
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        style={{
                          padding: "4px 13px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: 600,
                          background: c.bg,
                          border: `1px solid ${c.border}`,
                          color: c.color,
                          cursor: "default",
                          transition: "all 0.2s ease",
                          transform: isHovered ? "scale(1.12) translateY(-1px)" : "scale(1)",
                        }}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Divider */}
            <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.09), transparent)" }} />

            {/* ── Action Buttons ── */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "20px" }}>

              {/* Pass */}
              <button
                onClick={handlePass}
                className="swipe-btn swipe-btn-pass"
                style={{
                  transform: passed ? "scale(0.88) rotate(-15deg)" : "scale(1)",
                  transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
                }}
              >
                <span style={{ fontSize: "20px" }}>✕</span>
              </button>

              {/* Super Like */}
              <button
                onClick={handleSuperLike}
                className="swipe-btn swipe-btn-super"
                style={{
                  transform: superLiked ? "scale(1.28) rotate(12deg)" : "scale(1)",
                  transition: "all 0.35s cubic-bezier(0.34,1.56,0.64,1)",
                  boxShadow: superLiked ? "0 0 32px rgba(192,132,252,0.75)" : "",
                }}
              >
                <span style={{ fontSize: "18px" }}>⭐</span>
              </button>

              {/* Like */}
              <button
                onClick={handleLike}
                className="swipe-btn swipe-btn-like"
                style={{
                  transform: liked ? "scale(1.18) rotate(10deg)" : "scale(1)",
                  transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                  boxShadow: liked ? "0 0 32px rgba(233,69,96,0.75)" : "",
                }}
              >
                <span style={{ fontSize: "20px", display: "inline-block", animation: liked ? "heartbeat 0.5s ease" : "none" }}>
                  ♥
                </span>
              </button>

            </div>
          </div>

          {/* Brand gradient bar at bottom */}
          <div
            style={{
              height: "3px",
              background: "linear-gradient(90deg, #e94560 0%, #533483 50%, #0f3460 100%)",
              opacity: 0.8,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Usercard;