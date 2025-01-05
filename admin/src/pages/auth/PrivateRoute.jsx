import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const isLoggedIn = !!sessionStorage.getItem("isLoggedIn") && sessionStorage.getItem("userId") && sessionStorage.getItem("userName") && sessionStorage.getItem("userEmail");

  return isLoggedIn ? children : <Navigate to="/Login" />;
};

export default PrivateRoute;
