import { Navigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const AdminRoute = ({ children }) => {
  const { user } = useUser();

  if (!user) return <Navigate to="/login" replace />;

  return user.role === "admin" ? children : <Navigate to="/" replace />;
};

export default AdminRoute;