import { Link } from "react-router";
import CustomButton from "./buttons/CustomButton";
import { ArrowRightOutlined, WechatOutlined } from "@ant-design/icons";

const AuthNavbar = () => {
  return (
    <div className="navbar h-[76px]  p-[18px] flex justify-between items-center">
      <div className="logo">
        <Link to={"/chatapp"} className="flex justify-center items-center gap-[6px]">
          <span className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-600 rounded flex items-center justify-center text-white font-bold">
            <WechatOutlined />
          </span>
          <span className="font-bold">ChatApp</span>
        </Link>
      </div>
      <div className="authBtns flex gap-[12px]">
        <div className="signin">
          <Link to={"/login"}>
            <CustomButton icon={<ArrowRightOutlined />} value={"Signin"} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthNavbar;
