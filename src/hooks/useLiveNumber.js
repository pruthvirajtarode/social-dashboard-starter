import { useState, useEffect } from "react";

export default function useLiveNumber(initial, step = 5) {
  const [value, setValue] = useState(initial);

  useEffect(() => {
    const interval = setInterval(() => {
      setValue(v => v + Math.floor(Math.random() * step));
    }, 1500);

    return () => clearInterval(interval);
  }, [step]);

  return value;
}
