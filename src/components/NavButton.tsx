import React from "react";

const NavButton = (props) => {
  return (
    <button
      type="button"
      onClick={props?.onClick}
      className="px-4 cursor-pointer py-2 rounded font-black text-sm text-stone-300 bg-stone-600 shadow-inner border-2 border-stone-700 hover:shadow-amber-50"
    >
      {props?.text}
    </button>
  );
};

export default NavButton;
