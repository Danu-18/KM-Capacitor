import React from "react";

export function LearningCard({ title, description, gradient, onClick }) {
  return (
    <div
      onClick={onClick} // 👈 This makes it clickable!
      className={`bg-gradient-to-r ${gradient} rounded-xl p-4 sm:p-6 flex-1 min-w-[280px] transition-transform hover:scale-105 cursor-pointer`}
    >
      <h2 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">{title}</h2>
      <p className="text-sm sm:text-base text-white/90">{description}</p>
    </div>
  );
}
