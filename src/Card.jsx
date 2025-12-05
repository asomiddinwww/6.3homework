import {
  HeartFilled,
  HeartOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";
import { Button } from "antd";
import { useDispatch } from "react-redux";
import { getData } from "./shop-slice";

const Card = (props) => {
  const { image, title, priceNew } = props;

  const dispatch = useDispatch();

  return (
      <div className="card bg-white shadow-2xl rounded-[5px] pb-1 relative">
        <div className="overflow-hidden rounded-2xl">
          <img className="h-[250px] w-full rounded-b-2xl" src={image} />
          <p className=" absolute top-2 right-4 bg-white p-1 flex items-center justify-center rounded-full cursor-pointer">
            <HeartOutlined className="text-2xl" />
            <HeartFilled className="!hidden text-2xl !text-[#6f00ff]" />
          </p>
        </div>
        <div className="pl-3 pr-3">
          <h1>{title}</h1>
        </div>
        <div className="pl-3 pr-3 text-[#6f00ff]">${priceNew}</div>
        <div className="w-full flex pt-5 items-center justify-center  pl-1 pr-1">
          <Button
            onClick={() => dispatch(getData(props))}
            className="!w-full !bg-[#7000ff] active:!bg-[#7000ff] hover:!bg-[#6f00ffaf]"
            type="primary"
          >
            <ShoppingOutlined />
            shop
          </Button>
        </div>
      </div>
  );
};

export default Card;
