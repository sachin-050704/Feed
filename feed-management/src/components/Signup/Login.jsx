import { Row, Col } from "react-bootstrap";
import loginpic from '../../assets/Images/login.webp';
import logo from '../../assets/Images/logo.png';
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { useContext } from "react";
import { AppContext } from "../Message/AppContext";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPass] = useState("");
  const { setMsg } = useContext(AppContext);
  const navigate = useNavigate();


  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login/", {
        username: username,
        password: password,
      });

      localStorage.setItem("access", res.data.access)
      localStorage.setItem("refresh", res.data.refresh)
      localStorage.setItem("username", username)
      console.log(res.data.refresh);
      setMsg({
        message: "Login Successfully!",
        type:"success",
        id: Date.now()
      });
      navigate("/home")
    } catch (error) {
      // setMsg("Invalid Creditionals!");
      console.error(error)
      if (error.response && error.response.status === 401) {
        setMsg({
          message: "Invalid username or password!",
          type:"error",
          id: Date.now()
        });
      } else {
        setMsg({
          message: "Something went wrong. Please try again!",
          type:"error",
          id: Date.now()
        });
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg overflow-hidden">
        <Row className="h-full">
          {/* LEFT SECTION */}
          <Col lg={6} md={12} className=" flex flex-col justify-center bg-blue-50 p-5">
            <div className="mb-6">
              <img src={logo} alt="logo" className="w-16" />
            </div>

            <h1 className="hidden md:block text-3xl font-bold mb-4 leading-snug text-center">
              See everyday moments from your close friends.
            </h1>

            <img
              src={loginpic}
              alt="login"
              className="hidden md:block w-3/4 mt-4 rounded-xl  m-auto"
            />
          </Col>

          
          <Col lg={6} md={12} className="flex items-center justify-center p-8">
            <form method="POST" onSubmit={handleLogin} className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
              <h2 className="text-2xl font-semibold mb-6 text-center">
                Login to PostApp
              </h2>

              <input
                type="text"
                placeholder="Username"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full mb-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

              <input
                type="password"
                placeholder="Password"
                name="password"
                value={password}
                onChange={(e) => setPass(e.target.value)}
                className="w-full mb-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition mb-3"
              >
                Login
              </button>

              <button
                type="button"
                className="w-full border border-blue-500 text-blue-500 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                <Link to="/register" style={{ color: "black", textDecoration: "none" }}>Create New Account</Link>
              </button>
            </form>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Login;