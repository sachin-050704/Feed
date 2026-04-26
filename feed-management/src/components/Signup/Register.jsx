import { Row, Col } from "react-bootstrap";
import loginpic from '../../assets/Images/login.webp';
import logo from '../../assets/Images/logo.png';
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../Message/AppContext";

const Register = () => {

    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        username: "",
        email: "",
        dob: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({});
    const { setMsg } = useContext(AppContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validate = () => {
        let newErrors = {};

        if (!form.first_name.trim()) newErrors.first_name = "First name is required";
        if (!form.last_name.trim()) newErrors.last_name = "Last name is required";
        if (!form.username.trim()) newErrors.username = "Username is required";

        if (!form.email) {
            newErrors.email = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
            newErrors.email = "Invalid email format";
        }

        if (!form.dob) newErrors.dob = "Date of birth is required";

        if (!form.password) {
            newErrors.password = "Password is required";
        } else if (form.password.length < 6) {
            newErrors.password = "Minimum 6 characters required";
        }

        if (!form.confirmPassword) {
            newErrors.confirmPassword = "Confirm your password";
        } else if (form.password !== form.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            console.log("Form submitted:", form);

            try {
                const res = await axios.post("http://127.0.0.1:8000/register/", form)
                console.log(res)
                setMsg({
                    message: "User Registered Successfully!",
                    type: "success",
                    id: Date.now()
                });
                setForm({
                    firstName: "",
                    lastName: "",
                    username: "",
                    email: "",
                    dob: "",
                    password: "",
                    confirmPassword: "",
                });
                navigate("/login")
            }
            catch (error) {
                console.log(error);
                setMsg({
                    message: "Something Went Wrong!",
                    type: "error",
                    id: Date.now()
                });
            }

        }
    };


    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden">
                <Row className="h-full">

                    {/* Left Section */}
                    <Col lg={6} md={12} className="flex flex-col justify-center bg-blue-100 p-8" style={{ padding: "20px" }}>
                        <div className="mb-6 flex justify-center md:justify-start">
                            <img src={logo} alt="logo" className="w-16" />
                        </div>

                        <h1 className="hidden md:block text-3xl font-bold mb-6 leading-snug text-center text-gray-800">
                            See everyday moments from your close friends.
                        </h1>

                        <img
                            src={loginpic}
                            alt="login"
                            className="hidden md:block w-3/4 mt-4 rounded-xl m-auto"
                        />
                    </Col>

                    {/* Right Section */}
                    <Col lg={6} md={12} className="flex items-center justify-center p-8">
                        <form onSubmit={handleSubmit} className="space-y-5 w-full max-w-md">

                            {/* First + Last Name */}
                            <div className="grid grid-cols-2 gap-4 mb-2">
                                <div>
                                    <input
                                        type="text"
                                        name="first_name"
                                        placeholder="First Name"
                                        value={form.first_name}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 
                                        focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                                    />
                                    {errors.first_name && <p className="text-red-500 text-xs mt-1">{errors.first_name}</p>}
                                </div>

                                <div className="mb-2">
                                    <input
                                        type="text"
                                        name="last_name"
                                        placeholder="Last Name"
                                        value={form.last_name}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 
                                        focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                                    />
                                    {errors.last_name && <p className="text-red-500 text-xs mt-1">{errors.last_name}</p>}
                                </div>
                            </div>

                            {/* Username */}
                            <div className="mb-2">
                                <input
                                    type="text"
                                    name="username"
                                    placeholder="Username"
                                    value={form.username}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 
                                    focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                                />
                                {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
                            </div>

                            {/* Email */}
                            <div className="mb-2">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 
                                    focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                                />
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                            </div>

                            {/* DOB */}
                            <div className="mb-2">
                                <input
                                    type="date"
                                    name="dob"
                                    value={form.dob}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 
                                    focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 text-gray-500 transition"
                                />
                                {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob}</p>}
                            </div>

                            {/* Password */}
                            <div className="mb-2">
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={form.password}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 
                                    focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                                />
                                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                            </div>

                            {/* Confirm Password */}
                            <div className="mb-2">
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm Password"
                                    value={form.confirmPassword}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 rounded-lg bg-gray-50 border border-gray-300 
                                    focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
                                />
                                {errors.confirmPassword && (
                                    <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
                                )}
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold 
                                hover:bg-blue-600 active:scale-[0.98] transition duration-200 shadow-md"
                            >
                                Register
                            </button>

                            {/* Login link */}
                            <p className="text-sm text-center text-gray-600">
                                Already have an account?{" "}
                                <Link to={'/login'} className="text-blue-500 font-medium hover:underline">
                                    Login
                                </Link>
                            </p>

                        </form>
                    </Col>

                </Row>
            </div>
        </div>
    );
};

export default Register;