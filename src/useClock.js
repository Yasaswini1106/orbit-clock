import { useState, useEffect } from "react";

export default function useClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer;
    const tick = () => {
      setNow(new Date());
      // wait until the next full second, so the clock never drifts
      timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    tick();
    return () => clearTimeout(timer); // cleanup on unmount
  }, []);

  return now;
}
