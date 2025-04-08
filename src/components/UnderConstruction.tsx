import React from "react";

const UnderConstruction = ({ title }) => {
  return (
    <div
      className="text-white"
      style={{ fontFamily: "'Stalinist One', monospace" }}
    >
      <div className="relative h-full flex flex-col items-center md:justify-center overflow-hidden">
        <div className="relative bg-opacity-80 border border-yellow-300 mb-5 p-5 w-11/12 max-w-xl shadow-xl flex flex-col items-center justify-center min-h-[40vh] animate-fadeIn text-center z-10">
        <p className="text-amber-500 text-3xl mb-10">{title}</p>
          <div className="text-container mb-5 text-lg text-gray-200 z-10">
            <p>This page is currently being developed by our devs.</p>
            <div className="h-5"></div>
            <p className="text-sm text-amber-300">
              If this page is important to you, click on the button below to
              make this page one of our top priority.
            </p>
          </div>

          <button className="cursor-pointer animate-bounce hover:animate-none px-6 py-3 mt-5 bg-amber-500 text-black text-lg flex items-center gap-2 z-10 shadow-md hover:bg-yellow-200 hover:scale-105 hover:shadow-lg hover:border-2 transition">
            <img
              src="https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/arrow-up.svg"
              alt="Priority Up"
              className="w-6 h-6"
            />
            Make this a Priority
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnderConstruction;
