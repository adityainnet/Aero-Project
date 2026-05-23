import React from "react";

function Button({ text = "Sign In", hoverText = "Sign In" }) {
  return (
    <div className="group inline-block overflow-hidden rounded-lg">
      <button className="relative px-6 py-2 bg-black text-white font-medium shadow-md hover:bg-red-800 transition-all duration-300 ease-out">
        {/* Default Text */}
        <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {text}
        </span>

        {/* Hover Text */}
        <span className="absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
          {hoverText}
        </span>
      </button>
    </div>
  );
}

export default Button;
