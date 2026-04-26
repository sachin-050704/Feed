import { Outlet } from "react-router-dom";
import { Navigate } from "react-router-dom";



const PrivateRouting = () => {
    const token = localStorage.getItem("access")
    return (
        <>
            {token ? <Outlet /> : <Navigate to='/login'/>}
        </>
    )
}

export default PrivateRouting;