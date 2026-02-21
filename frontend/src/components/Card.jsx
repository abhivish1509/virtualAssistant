import React from "react";

function Card({ image, title, subtitle, isSelected }) {
  return (
    <div
      className={`
        relative w-[260px] h-[360px]
        rounded-[2.5rem] overflow-hidden
        group cursor-pointer
        backdrop-blur-2xl
        transition-all duration-500 ease-out
        ${
          isSelected
            ? "scale-105 border border-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.5)]"
            : "border border-white/10 hover:border-white/30 hover:scale-[1.03]"
        }
      `}
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
      }}
    >
      {/* Subtle inner glass reflection */}
      <div className="absolute inset-0 rounded-[2.5rem] bg-white/5 backdrop-blur-3xl"></div>

      {/* Image */}
      <img
        src={image}
        alt="assistant"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

      {/* Text Section */}
      <div className="absolute bottom-6 left-6 right-6 z-10">
        <h2 className="text-white text-xl font-semibold tracking-tight">
          {title}
        </h2>

        <p
          className={`text-sm mt-1 transition-colors duration-300 ${
            isSelected ? "text-blue-400" : "text-gray-400"
          }`}
        >
          {subtitle}
        </p>
      </div>

      {/* Neon selected dot */}
      {isSelected && (
        <div className="absolute top-5 right-5 w-3 h-3 rounded-full bg-blue-500 animate-pulse shadow-[0_0_20px_rgba(59,130,246,1)]"></div>
      )}
    </div>
  );
}

export default Card;
