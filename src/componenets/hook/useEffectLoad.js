import { useEffect, useState } from "react";

const useTypingEffect = (text, speed = 100) => {
  const [letters, setLetters] = useState([]);

  useEffect(() => {
    let index = 0;
    setLetters([]);

    const interval = setInterval(() => {
      if (index < text.length) {
        setLetters((prev) => [...prev, { char: text[index] }]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return letters;
};

export default useTypingEffect;