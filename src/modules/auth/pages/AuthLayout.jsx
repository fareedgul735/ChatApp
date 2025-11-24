import { Outlet } from "react-router";
import AuthNavbar from "../../../components/AuthNavbar";
import AuthFooter from "../../../components/AuthFooter";

const AuthLayout = () => {
  return (
    <>
      <div className="navbar">
        <AuthNavbar />
      </div>
      <div className="outlet">
        <Outlet />
      </div>
      <div className="footer">
        <AuthFooter />
      </div>
    </>
  );
};

export default AuthLayout;
