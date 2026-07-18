import Navbar from './components/Navbar';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { addUser } from './utils/userslice';
import BASE_URL from './utils/constant';

const Body = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const [checking, setChecking] = useState(true);

  const fetchuser = async () => {
    if (user) {
      setChecking(false);
      return;
    }
    try {
      const res = await axios.get(BASE_URL + "/profile/view", {
        withCredentials: true,
      });
      dispatch(addUser(res.data));
    } catch (err) {
      console.error(err);
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    fetchuser();
  }, []);

  if (checking) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0d0d1a',
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          border: '4px solid rgba(233,69,96,0.2)',
          borderTopColor: '#e94560',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div className="animated-bg" />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Body;