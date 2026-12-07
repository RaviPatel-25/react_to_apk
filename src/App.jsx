import { useState } from "react";
import SplashScreen from "./SplashScreen";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onDone={() => setShowSplash(false)} />;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Grocery App</h1>
      {/* your real app goes here */}
    </div>
  );
}