import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from "react-router-dom"
import Dashboard from "./components/Dashboard/Layout"
import Home from "./components/Home/Home"
import PrivateRouting from './components/Signup/PrivateRouting';
import Login from './components/Signup/Login';
import useAutoRefresh from './components/Signup/AutoRefresh';
import Profile from './components/Profile/Profile';
import AddPost from './components/Profile/AddPost';
import EditProfile from './components/Profile/EditProfile';
import EditPost from './components/Profile/EditPost';
import Register from './components/Signup/Register';
import { useContext, useEffect, useState } from 'react';
import { AppContext } from './components/Message/AppContext';


function App() {
  useAutoRefresh();

  const { msg } = useContext(AppContext);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (msg) {
      setVisible(true);

      const timer = setTimeout(() => {
        setVisible(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [msg]);

  return (
    <>
      <div style={{ position: "relative" }}>
        {msg && visible && <div style={{ padding: "8px 15px", backgroundColor: msg.type === "success" ? "rgba(0,0,0,0.5)" : msg.type === "error" ? "red" : "#101828", position: "fixed", top: "3%", right: "3%", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "16px", borderRadius: "10px", color: "white", opacity: "1" }}>{msg.message}</div>}
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route index element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path='/' element={<PrivateRouting />}>
            <Route index element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/addPost/:id" element={<AddPost />} />
            <Route path="/editPost/:id" element={<EditPost />} />
            <Route path="/editProfile" element={<EditProfile />} />
          </Route>
        </Routes>
      </div>
    </>
  )
}

export default App
