import { useState } from "react";

const Tooltip = ({ text, children }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative inline-block">
      <div
        className={`absolute z-10 px-3 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-md dark:bg-gray-700 transition-opacity duration-300 ${
          visible ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        style={{ top: "-2rem", left: "50%", transform: "translateX(-50%)" }}
      >
        {text}
      </div>
      <div
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        className="inline-block"
      >
        {children}
      </div>
    </div>
  );
};

export default Tooltip;
