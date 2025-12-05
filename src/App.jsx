import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import Card from "./Card";

const App = () => {
  const { data } = useSelector((state) => state.todoSlice);
  const dispatch = useDispatch();
  console.log(data);
  const [apiData, setApidata] = useState([]);

  useEffect(() => {
    fetch("https://69245b583ad095fb8473e105.mockapi.io/user/cards")
      .then((res) => res.json())
      .then((res) => setApidata(res));
  }, []);
  return (
    <>
      <div className="!w-[75%] !m-auto !p-10">
         <div className="grid grid-cols-4 gap-5">
          {apiData.map((value) => (
            <Card key={value.id} {...value} />
          ))}
        </div>
      </div>
    </>
  );
};

export default App;
