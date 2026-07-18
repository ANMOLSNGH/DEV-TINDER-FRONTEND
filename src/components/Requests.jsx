import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import axios from "axios";
import BASE_URL from "../utils/constant";
import { addrequest, removerequest } from "../utils/requestslice";

const Requests = () => {

    const dispatch = useDispatch();
    const requests = useSelector((store) => store.requests);

    const fetchrequests = async () => {
        try {
            const res = await axios.get(
                BASE_URL + '/user/connections/pending',
                { withCredentials: true }
            );
            dispatch(addrequest(res.data.data));
        } catch (err) {
            console.error("Failed to fetch requests:", err.message);
        }
    };

    useEffect(() => {
        fetchrequests();
    }, []);

    const handleReview = async (status, requestid) => {
        dispatch(removerequest(requestid));
        try {
            await axios.post(
                BASE_URL + `/request/review/${status}/${requestid}`,
                {},
                { withCredentials: true }
            );
        } catch (err) {
            console.error("Failed to review request:", err.message);
        }
    };

    if (!requests) return null;

    if (requests.length === 0) return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "12px" }}>
            <p style={{ fontSize: "48px" }}>📬</p>
            <h2 style={{ color: "#e94560", margin: 0 }}>No pending requests</h2>
            <p style={{ color: "rgba(240,244,248,0.5)", margin: 0 }}>When someone interests you, it'll show up here.</p>
        </div>
    );

    return (
        <div style={{ padding: "40px 20px", maxWidth: "600px", margin: "0 auto" }}>
            <h1 style={{ textAlign: "center", marginBottom: "28px", background: "linear-gradient(135deg, #e94560, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Connection Requests
            </h1>

            {requests.map((req) => {
                const person = req.fromuserid;

                return (
                    <div
                        key={req._id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "16px",
                            padding: "16px 20px",
                            marginBottom: "12px",
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "16px",
                            backdropFilter: "blur(12px)",
                            transition: "all 0.2s",
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = "rgba(233,69,96,0.06)";
                            e.currentTarget.style.borderColor = "rgba(233,69,96,0.25)";
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                        }}
                    >
                        <img
                            src={person?.photourl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${person?.firstname || "user"}&backgroundColor=b6e3f4`}
                            alt={person?.firstname}
                            style={{
                                width: "52px",
                                height: "52px",
                                borderRadius: "50%",
                                objectFit: "cover",
                                border: "2px solid rgba(233,69,96,0.4)",
                            }}
                            onError={e => { e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${person?.firstname || "user"}`; }}
                        />

                        <div style={{ flex: 1 }}>
                            <p style={{ fontWeight: 700, fontSize: "1rem", color: "#f0f4f8", margin: 0 }}>
                                {person?.firstname} {person?.lastname}
                            </p>
                            <p style={{ fontSize: "0.8rem", color: "rgba(240,244,248,0.45)", margin: "2px 0 0" }}>
                                wants to connect with you
                            </p>
                        </div>

                        <div style={{ display: "flex", gap: "8px" }}>
                            <button
                                onClick={() => handleReview("accepted", req._id)}
                                style={{
                                    padding: "6px 16px",
                                    borderRadius: "999px",
                                    fontSize: "12px",
                                    fontWeight: 600,
                                    background: "rgba(34,197,94,0.15)",
                                    border: "1px solid rgba(34,197,94,0.4)",
                                    color: "#4ade80",
                                    cursor: "pointer",
                                    transition: "all 0.2s",
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = "rgba(34,197,94,0.28)"}
                                onMouseLeave={e => e.currentTarget.style.background = "rgba(34,197,94,0.15)"}
                            >
                                ✓ Accept
                            </button>
                            <button
                                onClick={() => handleReview("rejected", req._id)}
                                style={{
                                    padding: "6px 16px",
                                    borderRadius: "999px",
                                    fontSize: "12px",
                                    fontWeight: 600,
                                    background: "rgba(233,69,96,0.15)",
                                    border: "1px solid rgba(233,69,96,0.4)",
                                    color: "#fb7185",
                                    cursor: "pointer",
                                    transition: "all 0.2s",
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = "rgba(233,69,96,0.28)"}
                                onMouseLeave={e => e.currentTarget.style.background = "rgba(233,69,96,0.15)"}
                            >
                                ✕ Reject
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Requests;
