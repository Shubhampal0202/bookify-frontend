import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import Loader from "./Loader";

function AdminRoute() {
  const { user, loading } = useSelector((state) => state.auth);

  if (loading) return <Loader />;

  if (!user) return <Navigate to="/login" />;

  if (user.role !== "admin") return <Navigate to="/" />;

  return <Outlet />;
}
export default AdminRoute;
