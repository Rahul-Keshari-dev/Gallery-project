import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "./components/Card";
import Button from "./components/Button";

const App = () => {
  const [userdata, setUserdata] = useState([]);
  const [index, setindex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`,
    );
    setUserdata(response.data);
  };

  useEffect(
    function () {
      getData();
    },
    [index],
  );

  let printUserData = (
    <h2 className="text-gray-500 text-sm -translate-x-1/2 -translate-y-1/2 font-bold absolute top-1/2 left-1/2">
      Loading...
    </h2>
  );
  if (userdata.length > 0) {
    printUserData = userdata.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }
  return (
    <div className="bg-black overflow-auto h-screen p-4 text-white">
      {/* <button
        onClick={getData}
        className="bg-orange-500 active:scale-95 mt-3 mb-5 px-6 py-2 rounded"
      >
        Get Data
      </button> */}

      <div className="flex p-2 h-[92%]  flex-wrap gap-8">{printUserData}</div>
      <Button index={index} setindex={setindex} setUserdata={setUserdata} />
    </div>
  );
};

export default App;
