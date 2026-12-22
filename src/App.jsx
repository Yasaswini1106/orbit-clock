import { useState, useEffect } from "react";
import useClock from "./useClock.js";
import Orbit from "./Orbit.jsx";

// The background "sky" follows the real time of day.
function getSky(hour) {
  if (hour >= 5 && hour < 8) return { name: "dawn", greeting: "Good morning" };
  if (hour >= 8 && hour < 17) return { name: "day", greeting: hour < 12 ? "Good morning" : "Good afternoon" };
  if (hour >= 17 && hour < 20) return { name: "dusk", greeting: "Good evening" };
  return { name: "night", greeting: hour >= 20 ? "Good evening" : "Quiet hours" };
}

const pad = (n) => String(n).padStart(2, "0");

export default function App() {
  const now = useClock();
  const [is24, setIs24] = useState(false);

  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();
  const shownHour = is24 ? pad(h) : h % 12 || 12;
  const period = h < 12 ? "AM" : "PM";
  const sky = getSky(h);

  useEffect(() => {
    document.body.dataset.sky = sky.name;
  }, [sky.name]);

  useEffect(() => {
    document.title = `${shownHour}:${pad(m)}:${pad(s)} | Orbit Clock`;
  }, [shownHour, m, s]);

  return (
    <main>
      <h1>{sky.greeting}</h1>

      <div className="dial">
        <svg viewBox="0 0 400 400" aria-hidden="true">
          <Orbit radius={180} progress={s / 60} color="#ff8fab" size={6} />
          <Orbit radius={152} progress={(m + s / 60) / 60} color="#7be0d6" size={9} />
          <Orbit radius={120} progress={((h % 12) + m / 60) / 12} color="#ffd166" size={12} />
        </svg>

        <time className="readout" dateTime={now.toISOString()}>
          <span className="time">{shownHour}:{pad(m)}</span>
          <span className="sub">{pad(s)} sec{!is24 && ` ${period}`}</span>
        </time>
      </div>

      <p>
        {now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
      </p>

      <button onClick={() => setIs24((v) => !v)}>
        Switch to {is24 ? "12" : "24"}-hour time
      </button>
    </main>
  );
}
