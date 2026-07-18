import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { removefeed } from "../utils/feedstore";
import BASE_URL from "../utils/constant";

const Usercard = ({ user }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const dispatch = useDispatch();

  const { _id, firstname, lastname, age, about, skills, photourl, gender } = user || {};

  const skillColors = [
    { bg: "rgba(244,63,94,0.15)", border: "rgba(244,63,94,0.35)", color: "#fb7185" },
    { bg: "rgba(139,92,246,0.15)", border: "rgba(139,92,246,0.35)", color: "#c084fc" },
    { bg: "rgba(6,182,212,0.15)", border: "rgba(6,182,212,0.35)", color: "#22d3ee" },
    { bg: "rgba(16,185,129,0.15)", border: "rgba(16,185,129,0.35)", color: "#34d399" },
    { bg: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.35)", color: "#fbbf24" },
  ];

  const handleSendRequest = async (status) => {
    if (!_id) return;
    dispatch(removefeed(_id));
    try {
      await axios.post(
        BASE_URL + `/request/${status}/${_id}`,
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "80vh", padding: "16px" }}>
      <div style={{ position: "relative", width: "100%", maxWidth: "380px" }}>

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

          <div style={{ position: "relative", height: "320px", overflow: "hidden" }}>
            {!imageLoaded && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(110deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.09) 50%, rgba(255,255,255,0.04) 75%)",
                }}
              />
            )}

            {photourl ? (
              <img
                src={photourl}
                alt={`${firstname || ""} ${lastname || ""}`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageLoaded(true)}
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
            ) : (
              <div style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, rgba(233,69,96,0.1), rgba(83,52,131,0.1))",
                fontSize: "5rem",
              }}>
                👤
              </div>
            )}

            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to bottom, transparent 30%, rgba(7,11,20,0.5) 60%, rgba(7,11,20,0.93) 100%)",
              }}
            />

            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 20px 16px" }}>
              <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#f0f4f8", lineHeight: 1.1, margin: 0 }}>
                {firstname || "Anonymous"}{" "}
                <span style={{ color: "#e94560" }}>{lastname}</span>
                {age && (
                  <span style={{ fontSize: "16px", fontWeight: 400, color: "rgba(240,244,248,0.55)", marginLeft: "6px" }}>
                    {age}
                  </span>
                )}
              </h2>
              {gender && (
                <p style={{ margin: "4px 0 0", fontSize: "12px", color: "rgba(240,244,248,0.5)" }}>
                  {gender}
                </p>
              )}
            </div>
          </div>

          <div style={{ padding: "18px 20px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>

            {about && (
              <p style={{ fontSize: "13.5px", lineHeight: "1.6", color: "rgba(240,244,248,0.62)", margin: 0 }}>
                {about}
              </p>
            )}

            <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.09), transparent)" }} />

            {skills?.length > 0 && (
              <div>
                <p style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(240,244,248,0.3)", marginBottom: "10px" }}>
                  Tech Stack
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {skills.map((skill, i) => {
                    const c = skillColors[i % skillColors.length];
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
                          transform: hoveredSkill === skill ? "scale(1.12) translateY(-1px)" : "scale(1)",
                        }}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {_id && (
              <>
                <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.09), transparent)" }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px" }}>
                  <button
                    onClick={() => handleSendRequest("ignored")}
                    className="swipe-btn swipe-btn-pass"
                  >
                    <span style={{ fontSize: "20px" }}>✕</span>
                    <span style={{ fontSize: "13px", fontWeight: 600, marginLeft: "6px" }}>Ignore</span>
                  </button>

                  <button
                    onClick={() => handleSendRequest("interested")}
                    className="swipe-btn swipe-btn-like"
                  >
                    <span style={{ fontSize: "20px" }}>♥</span>
                    <span style={{ fontSize: "13px", fontWeight: 600, marginLeft: "6px" }}>Interested</span>
                  </button>
                </div>
              </>
            )}
          </div>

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
