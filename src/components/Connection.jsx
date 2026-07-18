import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import axios from "axios";
import BASE_URL from "../utils/constant";
import { addconnection } from "../utils/connectionslice";

const Connection = () => {

    const dispatch = useDispatch();
    const connections = useSelector((store) => store.connection);
    const loggedUser = useSelector((store) => store.user);

    const fetchconnections = async () => {
        try {
            const res = await axios.get(
                BASE_URL + '/user/accepted',
                { withCredentials: true }
            );
            dispatch(addconnection(res.data.connectionRequests));
        } catch (err) {
            console.error("Failed to fetch connections:", err.message);
        }
    };

    useEffect(() => {
        fetchconnections();
    }, []);

    if (!connections) return null;

    if (connections.length === 0) return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "12px" }}>
            <p style={{ fontSize: "48px" }}>👥</p>
            <h2 style={{ color: "#e94560", margin: 0 }}>No connections yet</h2>
            <p style={{ color: "rgba(240,244,248,0.5)", margin: 0 }}>Start exploring to find your dev match!</p>
        </div>
    );

    return (
        <div style={{ padding: "40px 20px", maxWidth: "600px", margin: "0 auto" }}>
            <h1 style={{ textAlign: "center", marginBottom: "28px", background: "linear-gradient(135deg, #e94560, #c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                My Connections
            </h1>

            {connections.map((conn) => {
                const person = conn.fromuserid?._id === loggedUser?._id
                    ? conn.touserid
                    : conn.fromuserid;

                return (
                    <div
                        key={conn._id}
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

                        <div>
                            <p style={{ fontWeight: 700, fontSize: "1rem", color: "#f0f4f8", margin: 0 }}>
                                {person?.firstname} {person?.lastname}
                            </p>
                            <p style={{ fontSize: "0.8rem", color: "rgba(240,244,248,0.45)", margin: "2px 0 0" }}>
                                {person?.emailid}
                            </p>
                        </div>

                        <span style={{ marginLeft: "auto", padding: "4px 12px", borderRadius: "999px", fontSize: "11px", fontWeight: 600, background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)", color: "#4ade80" }}>
                            Connected ✓
                        </span>
                    </div>
                );
            })}
        </div>
    );
};

export default Connection;
