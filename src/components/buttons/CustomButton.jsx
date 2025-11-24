import { Button } from "antd";

const CustomButton = ({ onClick, className, value, icon }) => {
  return (
    <div>
      <Button onClick={onClick} className={className}>
        {icon}
        {value}
      </Button>
    </div>
  );
};

export default CustomButton;
