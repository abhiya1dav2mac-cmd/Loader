import React from "react";
import "./Loading.css";
import useTypingEffect from "../hook/useEffectLoad.js";

const Loading = () => {
  const letters = useTypingEffect("lRentroo");

  return (
    <div className="load">
      <h2>
        {letters.map((item, i) => (
          <span key={i} className="fade-letter">
            {item.char}
          </span>
        ))}
        <span className="domain">.in</span>
      </h2>
    </div>
  );
};

export default Loading;