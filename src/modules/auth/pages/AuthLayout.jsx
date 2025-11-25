import { Outlet } from "react-router";
import AuthNavbar from "../../../components/AuthNavbar";
import AuthFooter from "../../../components/AuthFooter";

const AuthLayout = () => {
  return (
    <div
      className="bg-gradient-to-b from-green-50 via-green-200 to-white"
    >
      <div className="navbar">
        <AuthNavbar />
      </div>
      <div className="outlet">
        <Outlet />
      </div>
      <div className="footer">
        <AuthFooter />
      </div>
    </div>
  );
};

export default AuthLayout;
