import { BrowserRouter, Routes, Route } from "react-router-dom";
import Body from "./Body";
import Login from "./Login";
import { Provider } from "react-redux";
import appstore from "./utils/appstore";


function App() {
  return (
    <Provider store={appstore}>
      <BrowserRouter>
        <Routes>

          <Route path="/login" element={<Login />} />

          <Route path="/" element={<Body />}>
            <Route index element={<div style={{color:'white',padding:'40px'}}>🎉 You are logged in! Feed coming soon...</div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;