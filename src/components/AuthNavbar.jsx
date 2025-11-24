import { Link } from "react-router";
import CustomButton from "./buttons/CustomButton";
import { WechatOutlined } from "@ant-design/icons";

const AuthNavbar = () => {
  return (
    <div className="navbar flex justify-between items-center">
      <div className="logo flex gap-[6px]">
        <span>
          <WechatOutlined />
        </span>
        <span>ChatApp</span>
      </div>
      <div className="authBtns">
        <div className="login">
          <Link to={"/login"}>
            <CustomButton value={"Login"} />
          </Link>
        </div>
        <div className="register">
          <Link to={"/register"}>
            <CustomButton value={"Register"} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthNavbar;
