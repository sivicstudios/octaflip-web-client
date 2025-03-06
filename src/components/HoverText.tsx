import { useState } from "react";
import useMousePosition from "../hooks/useMousePosition";

const HoverText = ({ text, children }) => {
  const { x, y } = useMousePosition();
  const [hovering, setHovering] = useState(false);

  return (
    <div
      className=""
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {children}
      {hovering && (
        <div
          className="fixed pointer-events-none  text-white text-sm px-2 py-1 rounded shadow-lg"
          style={{
            top: y - 15, // Adjust offset
            left: x - 15, // Adjust offset
            transform: "translate(-50%, -50%)",
            zIndex: 99999,
          }}
        >
          {text}
        </div>
      )}
    </div>
  );
};

export default HoverText;
