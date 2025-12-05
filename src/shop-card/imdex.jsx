import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { HeartOutlined, HeartFilled, ShoppingOutlined } from "@ant-design/icons";
import { Button } from "antd";

const Korzinca = () => {
  const dispatch = useDispatch();
  const { korzinkaData } = useSelector((state) => state.shopSlice);

  return (
    <div>
      <h1>Shop</h1>

      <div className="w-full p-20 grid grid-cols-4 gap-5">
        {korzinkaData.map((value) => (
          <div
            key={value.id}
            className="card bg-white shadow-2xl rounded-[5px] pb-1 relative"
          >
            <div className="overflow-hidden rounded-2xl">
              <img
                className="h-[250px] w-full rounded-b-2xl"
                src={value.image}
                alt=""
              />
              <p className="absolute top-2 right-4 bg-white p-1 flex items-center justify-center rounded-full cursor-pointer">
                <HeartOutlined className="text-2xl" />
                <HeartFilled className="!hidden text-2xl !text-[#6f00ff]" />
              </p>
            </div>

            <div className="pl-3 pr-3">
              <h1>{value.title}</h1>
            </div>

            <div className="pl-3 pr-3 text-[#6f00ff]">${value.priceNew}</div>

            <div className="w-full flex pt-5 items-center justify-center pl-1 pr-1">
              <Button
                onClick={() => dispatch(getData(value))}
                className="!w-full !bg-[#7000ff] active:!bg-[#7000ff] hover:!bg-[#6f00ffaf]"
                type="primary"
              >
                <ShoppingOutlined />
                shop
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Korzinca;
