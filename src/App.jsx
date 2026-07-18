import { BrowserRouter, Routes, Route } from "react-router-dom";
import Body from "./Body";
import Login from "./pages/Login";
import Feed from "./components/Feed";
import { Provider } from "react-redux";
import appstore from "./utils/appstore";
import Profile from './pages/Profile';
import Connection from './components/Connection';
import Requests from './components/Requests';

function App() {
  return (
    <Provider store={appstore}>
      <BrowserRouter>
        <Routes>

          <Route path="/login" element={<Login />} />

          <Route path="/" element={<Body />}>
            <Route index element={<Feed />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/connections" element={<Connection />} />
            <Route path="/requests" element={<Requests />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;