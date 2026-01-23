import React from "react";

const Background: React.FC = () => {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden"
      style={{
        backgroundColor: "#000000",
      }}
    >
      {/* Subtle depth mask */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 0%, rgba(1, 1, 1, 0.8) 100%)",
        }}
      />

      {/* Atmospheric glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-red-950/[0.03] rounded-full blur-[180px] animate-pulse" />
      <div
        className="absolute bottom-[-5%] right-[-5%] w-[40vw] h-[40vw] bg-red-900/[0.02] rounded-full blur-[150px] animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      {/* Static server grid points */}
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-8 gap-32 p-32 opacity-[0.03] pointer-events-none">
        {Array.from({ length: 48 }).map((_, i) => (
          <div
            key={i}
            className="w-0.5 h-0.5 rounded-full bg-red-600 server-led"
            style={{
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Background;
