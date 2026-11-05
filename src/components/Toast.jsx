import React from "react";
import { Check } from "lucide-react";

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "80px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(15, 20, 28, 0.95)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        color: "#e6eef8",
        border: "1px solid rgba(0, 180, 255, 0.35)",
        borderRadius: "10px",
        padding: "10px 18px",
        fontSize: "13px",
        fontWeight: "500",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
        zIndex: 10000,
        pointerEvents: "none",
        animation: "fadeInUp 0.25s ease-out",
      }}
    >
      <Check size={16} color="#00ff88" strokeWidth={2.5} />
      <span>{message}</span>
    </div>
  );
}

