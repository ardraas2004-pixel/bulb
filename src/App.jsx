import React, { useState } from "react";

const App = () => {

  const [button, setButton] = useState("");
  

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center">

      <img
      style={{ filter: `drop-shadow(0 0 30px ${button})` }}
        className="w-64 transition duration-500 "
        src="https://static.vecteezy.com/system/resources/previews/072/882/006/non_2x/glass-bulb-hanging-on-a-rope-isolated-on-transparent-background-free-png.png"
        alt="Bulb"
      />

      <div className="flex flex-row gap-5 mt-8">

      
        <button
          onClick={() => setButton("yellow")}
          className={`w-16 h-8 rounded-full p-1 flex items-center transition duration-300 ${
            button === "yellow" ? "bg-yellow-500 justify-end" : "bg-gray-500 justify-start"
          }`}
        >
          <span className="w-6 h-6 bg-white rounded-full shadow"></span>
        </button>

      
        <button
          onClick={() => setButton("red")}
          className={`w-16 h-8 rounded-full p-1 flex items-center transition duration-300 ${
            button === "red" ? "bg-red-500 justify-end" : "bg-gray-500 justify-start"
          }`}
        >
          <span className="w-6 h-6 bg-white rounded-full shadow"></span>
        </button>

     
        <button
          onClick={() => setButton("green")}
          className={`w-16 h-8 rounded-full p-1 flex items-center transition duration-300 ${
            button === "green" ? "bg-green-500 justify-end" : "bg-gray-500 justify-start"
          }`}
        >
          <span className="w-6 h-6 bg-white rounded-full shadow"></span>
        </button>

      
        <button
          onClick={() => setButton("blue")}
          className={`w-16 h-8 rounded-full p-1 flex items-center transition duration-300 ${
            button === "blue" ? "bg-blue-500 justify-end" : "bg-gray-500 justify-start"
          }`}
        >
          <span className="w-6 h-6 bg-white rounded-full shadow"></span>
        </button>

       
        <button
          onClick={() => setButton("purple")}
          className={`w-16 h-8 rounded-full p-1 flex items-center transition duration-300 ${
            button === "purple" ? "bg-purple-500 justify-end" : "bg-gray-500 justify-start"
          }`}
        >
          <span className="w-6 h-6 bg-white rounded-full shadow"></span>
        </button>

      </div>

    </div>
  );
};

export default App;