import { useDispatch, useSelector } from "react-redux"
import Usercard from "./Usercard"
import axios from "axios";
import { addfeed } from "./utils/feedstore";
import BASE_URL from "./utils/constant";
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
  }
  useEffect(() => {
    fetchfeed();
  }, [])
  return (
    <div>
      {feed && feed.length > 0
        ? <Usercard user={feed[0]} />
        : <p style={{ color: '#e94560', textAlign: 'center' }}>Loading feed...</p>
      }
    </div>
  )
}

export default Feed