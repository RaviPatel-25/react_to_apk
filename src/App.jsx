
import React, { useState } from "react";

const palettes = [
  ["#FF6B6B", "#C44569"],
  ["#845EC2", "#4B4453"],
  ["#008F7A", "#005B50"],
  ["#FF9671", "#D65DB1"],
  ["#4D96FF", "#3D5AF1"],
  ["#FFC75F", "#F9A826"],
  ["#00C9A7", "#008E9B"],
  ["#B39CD0", "#845EC2"],
  ["#F9F871", "#FF9671"],
  ["#0081CF", "#005B96"],
];

function hashString(str) {
  let hash = 0;

  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }

  return Math.abs(hash);
}

export default function App() {
  const [name, setName] = useState("Ravi Patel");
  const [size, setSize] = useState(150);

  const names = [
    "Ravi Patel",
    "John Smith",
    "Alice Johnson",
    "Rahul Kumar",
    "Developer",
    "ChatGPT",
  ];

  const getAvatar = (text, avatarSize = 120) => {
    const value = String(text).trim() || "User";
    const hash = hashString(value.toLowerCase());
    const colors = palettes[hash % palettes.length];

    const initials = value
      .split(/\s+/)
      .slice(0, 2)
      .map(word => word[0])
      .join("")
      .toUpperCase();

    const shapes = Array.from({ length: 6 }, (_, i) => {
      const seed = hash + i * 137;

      return {
        left: (seed * 17) % 100,
        top: (seed * 29) % 100,
        size: 15 + ((seed * 7) % 45),
        rotation: seed % 360,
      };
    });

    return (
      <div
        style={{
          width: avatarSize,
          height: avatarSize,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontWeight: 800,
          fontSize: avatarSize * 0.35,
          fontFamily: "Arial, sans-serif",
          flexShrink: 0,
        }}
      >
        {shapes.map((shape, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${shape.left}%`,
              top: `${shape.top}%`,
              width: `${shape.size}%`,
              height: `${shape.size}%`,
              borderRadius: i % 2 ? "50%" : "25%",
              background: "rgba(255,255,255,0.13)",
              transform: `rotate(${shape.rotation}deg)`,
            }}
          />
        ))}

        <span style={{ zIndex: 1 }}>{initials}</span>
      </div>
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "25px 15px",
        fontFamily: "Arial, sans-serif",
        color: "#fff",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          background: "#1e293b",
          borderRadius: "22px",
          padding: "28px",
          boxSizing: "border-box",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "28px",
            margin: "0 0 10px",
          }}
        >
          Avatar Generator
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            fontSize: "14px",
            lineHeight: 1.6,
          }}
        >
          Generate beautiful avatars using text.
          No AI or external API required.
        </p>

        {/* Avatar Preview */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
            padding: "30px 0",
          }}
        >
          {getAvatar(name, size)}

          <h2 style={{ margin: 0, fontSize: "21px" }}>
            {name.trim() || "User"}
          </h2>

          <span style={{ color: "#38bdf8", fontSize: "12px" }}>
            Generated Avatar
          </span>
        </div>

        {/* Name Input */}

        <div style={{ display: "flex", flexDirection: "column", gap: "13px" }}>
          <label style={{ fontSize: "14px", fontWeight: "bold" }}>
            Enter your name
          </label>

          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Type something..."
            style={{
              padding: "13px",
              borderRadius: "9px",
              border: "1px solid #475569",
              background: "#0f172a",
              color: "#fff",
              fontSize: "16px",
              outline: "none",
            }}
          />

          {/* Size Control */}

          <label style={{ fontSize: "14px", fontWeight: "bold" }}>
            Avatar Size: {size}px
          </label>

          <input
            type="range"
            min="80"
            max="250"
            value={size}
            onChange={e => setSize(Number(e.target.value))}
            style={{ width: "100%" }}
          />

          {/* Reset Button */}

          <button
            onClick={() => {
              setName("Ravi Patel");
              setSize(150);
            }}
            style={{
              padding: "12px",
              borderRadius: "9px",
              border: "none",
              background: "#3b82f6",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              marginTop: "8px",
            }}
          >
            Reset
          </button>
        </div>

        <div
          style={{
            height: "1px",
            background: "#334155",
            margin: "25px 0",
          }}
        />

        {/* Example Avatars */}

        <h3 style={{ fontSize: "17px", marginBottom: "18px" }}>
          Try Examples
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px 10px",
          }}
        >
          {names.map((item, index) => (
            <button
              key={index}
              onClick={() => setName(item)}
              style={{
                background: "transparent",
                border: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              {getAvatar(item, 65)}

              <span
                style={{
                  fontSize: "11px",
                  color: "#cbd5e1",
                  textAlign: "center",
                }}
              >
                {item}
              </span>
            </button>
          ))}
        </div>

        <p
          style={{
            textAlign: "center",
            color: "#64748b",
            fontSize: "12px",
            marginTop: "30px",
          }}
        >
          Made with React + JavaScript
        </p>
      </div>
    </div>
  );
}
