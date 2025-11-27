import { Button } from "antd";
const ButtonStyling =
  "!flex !items-center !justify-center !gap-2 !px-6 !py-5 !rounded-full !font-semibold !text-base !text-white !bg-gradient-to-r !from-green-400 !to-green-600 hover:!opacity-90 !transition-all !duration-200 !ease-in-out !shadow-md hover:!shadow-lg hover:!scale-95 active:!scale-90";

const CustomButton = ({ onClick, className = ButtonStyling, value, icon }) => {
  return (
    <div>
      <Button onClick={onClick} className={ButtonStyling || className}>
        {value}
        {icon}
      </Button>
    </div>
  );
};

export default CustomButton;
