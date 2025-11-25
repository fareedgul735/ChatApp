import { Link } from "react-router";
import CustomButton from "./buttons/CustomButton";
import { ArrowRightOutlined, WechatOutlined } from "@ant-design/icons";
import { FiLogIn } from "react-icons/fi";

const AuthNavbar = () => {
  return (
    <div className="navbar h-[76px]  p-[18px] flex justify-between items-center">
      <div className="logo flex justify-center items-center gap-[6px]">
        <span className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-600 rounded flex items-center justify-center text-white font-bold">
          <WechatOutlined />
        </span>
        <span>ChatApp</span>
      </div>
      <div className="authBtns flex gap-[12px]">
        <div className="login">
          <Link to={"/login"}>
            <CustomButton icon={<ArrowRightOutlined />} value={"Login"} />
          </Link>
        </div>
        <div className="register">
          <Link to={"/register"}>
            <CustomButton icon={<FiLogIn />} value={"Register"} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthNavbar;
