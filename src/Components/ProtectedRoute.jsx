import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import Loader from "./Loader";


function ProtectedRoute() {
    const { user, loading } = useSelector((state) => state.auth)
    if (loading) {
        return <Loader/>;
    }
    return user ? <Outlet/> : <Navigate to="/login"/>
}
export default ProtectedRoute;