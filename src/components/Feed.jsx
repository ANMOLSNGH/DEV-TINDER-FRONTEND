import { useDispatch, useSelector } from "react-redux";
import Usercard from "./Usercard";
import axios from "axios";
import { addfeed } from "../utils/feedstore";
import BASE_URL from "../utils/constant";
import { useEffect } from "react";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);

  const fetchfeed = async () => {
    try {
      const res = await axios.get(
        BASE_URL + "/feed",
        { withCredentials: true }
      );
      dispatch(addfeed(res.data));
    } catch (err) {
      console.error("Feed fetch error:", err.message);
    }
  };

  useEffect(() => {
    if (feed && feed.length > 0) return;
    fetchfeed();
  }, []);

  if (!feed) return null;

  if (!Array.isArray(feed) || feed.length === 0) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh", gap: "12px" }}>
        <p style={{ fontSize: "48px" }}>🎉</p>
        <h2 style={{ color: "#f0f4f8", margin: 0 }}>You're all caught up!</h2>
        <p style={{ color: "rgba(240,244,248,0.5)", margin: 0 }}>No more profiles to explore right now.</p>
      </div>
    );
  }

  return (
    <div>
      <Usercard user={feed[0]} />
    </div>
  );
};

export default Feed;
