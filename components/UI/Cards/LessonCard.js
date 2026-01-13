import React, { useState } from 'react'
import { PlayCircleIcon, ClockIcon, XIcon } from 'lucide-react'
export function LessonCard({ lesson }) {
  const [isHovered, setIsHovered] = useState(false)
  return (
    <div
      className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-2 border border-slate-700/50 hover:border-slate-600"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col sm:flex-row">
        {/* Thumbnail Section */}
        <div className="relative sm:w-72 h-56 sm:h-auto flex-shrink-0 overflow-hidden">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${lesson.color} opacity-30 group-hover:opacity-40 transition-opacity duration-300`}
          ></div>
          <img
            src={lesson.thumbnail}
            alt={lesson.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Play Button Overlay */}
          <div
            className={`absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="transform transition-transform duration-300 group-hover:scale-110">
              <PlayCircleIcon className="w-20 h-20 text-white drop-shadow-lg" />
            </div>
          </div>
          {/* Close Button */}
          <button className="absolute top-3 right-3 w-9 h-9 bg-slate-900/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-slate-800 transition-all hover:scale-110 shadow-lg">
            <XIcon className="w-5 h-5 text-gray-300" />
          </button>
          {/* Duration Badge */}
          <div className="absolute bottom-3 right-3 bg-slate-900/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg">
            <ClockIcon className="w-4 h-4" />
            {lesson.duration}
          </div>
        </div>
        {/* Content Section */}
        <div className="flex-1 p-7">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-5 group-hover:text-blue-400 transition-colors leading-tight">
            {lesson.title}
          </h2>
          <ul className="space-y-3">
            {lesson.description.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-300 text-base">
                <span className="text-blue-400 mt-1.5 flex-shrink-0 font-bold">▸</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}