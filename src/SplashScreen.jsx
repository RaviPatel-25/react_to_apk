import { useEffect, useState } from "react";
import "./SplashScreen.css";

// Shows an animated splash, then fades out and calls onDone.
export default function SplashScreen({ onDone, duration = 2000 }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setLeaving(true), duration);
    const doneTimer = setTimeout(() => onDone && onDone(), duration + 500);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [duration, onDone]);

  return (
    <div className={`splash ${leaving ? "splash--leave" : ""}`}>
      <svg className="splash__logo" viewBox="0 0 1024 1024" width="160" height="160">
        <path d="M300 440 L724 440 L676 740 Q670 770 640 770 L384 770 Q354 770 348 740 Z" fill="#fff" />
        <rect x="270" y="400" width="484" height="56" rx="28" fill="#fff" />
        <path d="M400 440 Q400 270 512 270 Q624 270 624 440" fill="none" stroke="#fff" strokeWidth="40" strokeLinecap="round" />
        <path d="M512 330 Q600 250 690 270 Q670 360 580 380 Q540 385 512 330Z" fill="#A7E36B" />
      </svg>
      <h1 className="splash__title">Grocery App</h1>
      <p className="splash__tag">Your list, always with you</p>
      <div className="splash__dots">
        <span /><span /><span />
      </div>
    </div>
  );
}