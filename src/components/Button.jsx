import React from "react";

const Button = ({ index, setindex, setUserdata }) => {
  return (
    <div>
      <div className="flex justify-center gap-10 items-center p-4">
        <button
          onClick={() => {
            if (index > 1) {
              setindex(index - 1);
              setUserdata([]);
            }
          }}
          className="bg-yellow-400 font-semibold active:scale-95 text-lg px-8 py-2 rounded"
        >
          Prev
        </button>
        <h4>Page {index}</h4>
        <button
          onClick={() => {
            setindex(index + 1);
            setUserdata([]);
          }}
          className="bg-yellow-400 font-semibold active:scale-95 text-lg px-8 py-2 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Button;
