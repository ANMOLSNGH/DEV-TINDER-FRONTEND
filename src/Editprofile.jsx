import React, { useState } from "react";
import axios from "axios";
import BASE_URL from "./utils/constant";
import Usercard from "./Usercard";
import { useDispatch } from "react-redux";
import { addUser } from "./utils/userslice";
const Editprofile = ({ user }) => {

    // Pre-fill form with current user data from Redux
    const [firstname, setFirstname] = useState(user?.firstname || "");
    const [lastname, setLastname] = useState(user?.lastname || "");
    const [age, setAge] = useState(user?.age || "");
    const [gender, setGender] = useState(user?.gender || "");
    const [photourl, setPhotourl] = useState(user?.photourl || "");
    const [about, setAbout] = useState(user?.about || "");
    const [toast, setToast] = useState("");
    const dispatch = useDispatch();
    const handleSave = async () => {
        try {
            const res = await axios.patch(
                BASE_URL + "/profile/edit",
                { firstname, lastname, age, gender, photourl, about },
                { withCredentials: true }
            );
            setToast("Profile updated successfully! ✅");
            setTimeout(() => setToast(""), 3000);
          
            
            dispatch(addUser({ ...user, firstname, lastname, age, gender, photourl, about }));
        } catch (err) {
            setToast("Failed to update profile ❌");
            setTimeout(() => setToast(""), 3000);
        }
    };
    // Live preview card data — updates as user types
    const previewUser = { firstname, lastname, age, gender, photourl, about };
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "48px",
                padding: "40px 20px",
                flexWrap: "wrap",
            }}
        >
            {/* ── Left: Edit Form ── */}
            <div
                style={{
                    width: "100%",
                    maxWidth: "420px",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "24px",
                    padding: "36px 32px",
                    backdropFilter: "blur(20px)",
                }}
            >
                {/* Title */}
                <h2
                    style={{
                        fontSize: "1.5rem",
                        fontWeight: 700,
                        marginBottom: "28px",
                        background: "linear-gradient(135deg, #e94560, #c084fc)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}
                >
                    Edit Profile
                </h2>
                {/* Form Fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {/* First Name */}
                    <div>
                        <label className="field-label">First Name</label>
                        <input
                            className="input-brand"
                            type="text"
                            value={firstname}
                            onChange={(e) => setFirstname(e.target.value)}
                            placeholder="Enter first name"
                        />
                    </div>
                    {/* Last Name */}
                    <div>
                        <label className="field-label">Last Name</label>
                        <input
                            className="input-brand"
                            type="text"
                            value={lastname}
                            onChange={(e) => setLastname(e.target.value)}
                            placeholder="Enter last name"
                        />
                    </div>
                    {/* Age */}
                    <div>
                        <label className="field-label">Age</label>
                        <input
                            className="input-brand"
                            type="number"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            placeholder="Enter age"
                            min="18"
                            max="60"
                        />
                    </div>
                    {/* Gender */}
                    <div>
                        <label className="field-label">Gender</label>
                        <select
                            className="input-brand"
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            style={{ cursor: "pointer" }}
                        >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    {/* Photo URL */}
                    <div>
                        <label className="field-label">Photo URL</label>
                        <input
                            className="input-brand"
                            type="url"
                            value={photourl}
                            onChange={(e) => setPhotourl(e.target.value)}
                            placeholder="https://your-photo-url.com/photo.jpg"
                        />
                    </div>
                    {/* About */}
                    <div>
                        <label className="field-label">About</label>
                        <textarea
                            className="input-brand"
                            rows={3}
                            value={about}
                            onChange={(e) => setAbout(e.target.value)}
                            placeholder="Tell others about yourself..."
                            style={{ resize: "none" }}
                        />
                    </div>
                    {/* Save Button */}
                    <button className="btn-brand" onClick={handleSave} style={{ marginTop: "8px" }}>
                        Save Profile
                    </button>
                    {/* Toast message */}
                    {toast && (
                        <p style={{ textAlign: "center", fontSize: "0.85rem", color: toast.includes("✅") ? "#4ade80" : "#f87171" }}>
                            {toast}
                        </p>
                    )}
                </div>
            </div>
            {/* ── Right: Live Preview Card ── */}
            <div>
                <p
                    style={{
                        textAlign: "center",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "rgba(240,244,248,0.3)",
                        marginBottom: "16px",
                    }}
                >
                    Live Preview
                </p>
                <Usercard user={previewUser} />
            </div>
            {/* Inline label style */}
            <style>{`
        .field-label {
          display: block;
          margin-bottom: 7px;
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-secondary);
          letter-spacing: 0.02em;
        }
      `}</style>
        </div>
    );
};
export default Editprofile;
