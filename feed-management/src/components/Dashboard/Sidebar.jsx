import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { TbLayoutSidebarLeftCollapse } from "react-icons/tb";
import { GrHomeRounded } from "react-icons/gr";
import { MdLogout } from "react-icons/md";
import { FiUser } from "react-icons/fi";
import API from "../Axios/axiosInterceptor";
import userProfile from '../../assets/Images/profile.png';
import { AppContext } from "../Message/AppContext";

export default function Sidebar({ isOpen, setIsOpen }) {
    const [user, setUser] = useState();
    const userUsername = localStorage.getItem("username");
    const navigate = useNavigate();
    const { setMsg } = useContext(AppContext);

    useEffect(() => {
        const getUsers = async () => {
            try {
                const res = await API.get("/users/");
                const profUser = res.data.find((q) => q.username === userUsername);
                setUser(profUser);
                console.log(profUser)
            } catch (err) {
                console.error(err);
            }
        };

        getUsers();
    }, []);

    const handleLogOut = () => {
        localStorage.removeItem("access")
        localStorage.removeItem("username")
        localStorage.removeItem("token")
        setMsg({
        message: "Logout Successfully!",
        type:"success",
        id: Date.now()
      });
        navigate("/login")
    }

    return (
        <div
            className={`bg-gray-200 text-white h-screen p-4 fixed top-0 left-0 z-50 transition-all duration-300 flex flex-col ${isOpen ? "w-74 translate-x-0" : "w-74 -translate-x-full md:translate-x-0 md:w-16"
                }`}
        >
            <div className="flex justify-between items-center" style={{ marginBottom: "10px" }}>
                <h1 className={`p-0 m-0 ${isOpen ? "w-1/3" : "hidden"}`} style={{ color: "red" }}>BuzzPost</h1>
                <button className=" text-xl text-black" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <TbLayoutSidebarLeftCollapse /> : "→"}</button>
            </div>

            {/* Menu */}
            <NavLink to="/home" style={{ textDecoration: "none" }}>
                {({ isActive }) => (
                    <div
                        className={`p-2 rounded cursor-pointer hover:bg-gray-400 ${isActive ? "text-blue-500" : "text-black"
                            }`}
                    >
                        {isOpen ? <div className="flex items-center gap-3 font-bold"><span><GrHomeRounded /></span>Home</div> : <span><GrHomeRounded /></span>}
                    </div>
                )}
            </NavLink>


            <NavLink to="/profile" style={{ textDecoration: "none" }}>
                {({ isActive }) => (
                    <div
                        className={`p-2 rounded cursor-pointer hover:bg-gray-400 ${isActive ? "text-blue-500" : "text-black"
                            }`}
                    >
                        {isOpen ? <div className="flex items-center gap-3 font-bold"><span><FiUser /></span>Profile</div> : <span><FiUser /></span>}
                    </div>
                )}
            </NavLink>

            <div className="hover:bg-gray-400 p-2 rounded cursor-pointer text-red-500" onClick={handleLogOut}>
                {isOpen ? <div className="flex items-center gap-3 font-bold"><span><MdLogout /></span>LogOut</div> : <span><MdLogout /></span>}
            </div>

            <div className="mt-auto">
                {isOpen ? <div className="flex items-center gap-3 px-3 py-2 bg-gray-300 text-black rounded-lg w-full">
                    <div className="w-10 h-10 rounded-full bg-transparent flex items-center justify-center overflow-hidden">
                        <img src={user?.profile ? user?.profile : userProfile} alt="" />
                    </div>
                    <div className="flex flex-col leading-tight">
                        <span className="font-medium text-sm"><span>{user?.first_name} </span><span>{user?.last_name}</span></span>
                        <span className="text-gray-800 text-xs">Free</span>
                    </div>
                </div>:""}
            </div>

         </div>
    );
}