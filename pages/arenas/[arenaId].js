import { useState } from "react";
import { useRouter } from "next/router";
import DashboardLayout from "../../layouts/dashboard";
// import { usePopularTopicsQuery } from "../../redux/apis/muqablaApi";
import { useGetArenaDetailsQuery } from "../../redux/apis/arenaApi";
import { skipToken } from "@reduxjs/toolkit/query/react";
import VideoPlayer from "../../components/UI/Video";
import { ArrowLeftRight, Play, Star } from "lucide-react";

const ArenaDetailsPage = () => {
  const router = useRouter();
  const [showVideo, setShowVideo] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredStep, setHoveredStep] = useState(null);
  const arenaId = router.query.arenaId;

  const {
    data: arenaData,
    isFetching,
    isError,
  } = useGetArenaDetailsQuery(arenaId ? arenaId : skipToken);

  if (isFetching)
    return <div className="p-4 text-gray-900 dark:text-white">Loading...</div>;

  if (isError)
    return (
      <div className="p-4 text-gray-900 dark:text-white">
        Error loading topics
      </div>
    );

  // ✅ ONLY TOPICS (NO ZONES)
  const topics = arenaData || [];

  // --- MAP CONFIG ---
  const STEP_HEIGHT = 120;
  const TOTAL_HEIGHT = topics.length * STEP_HEIGHT + 150;

  const getXPos = (index) => {
    const positions = [50, 75, 50, 25];
    return positions[index % 4];
  };

  const generatePath = () => {
    if (topics.length === 0) return "";
    let path = `M ${getXPos(0)} 60 `;

    topics.forEach((_, i) => {
      if (i === topics.length - 1) return;

      const currentX = getXPos(i);
      const currentY = i * STEP_HEIGHT + 60;
      const nextX = getXPos(i + 1);
      const nextY = (i + 1) * STEP_HEIGHT + 60;

      const cp1X = currentX;
      const cp1Y = currentY + STEP_HEIGHT * 0.5;
      const cp2X = nextX;
      const cp2Y = nextY - STEP_HEIGHT * 0.5;

      path += `C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${nextX} ${nextY} `;
    });

    return path;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#121212] transition-colors duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-8 px-4 pt-4">
        <h1 className="text-2xl font-bold text-[#079E66]">
          {arenaData?.name || "Topics"}
        </h1>

        <button
          onClick={() => setShowVideo(!showVideo)}
          className="p-2 rounded-full border transition-all
            bg-white text-gray-700 border-gray-300 hover:bg-gray-100
            dark:bg-white/10 dark:text-white dark:border-white/10 dark:hover:bg-white/20"
        >
          <ArrowLeftRight className="w-6 h-6" />
        </button>
      </div>

      {!showVideo ? (
        // === TOPICS MAP VIEW ===
        <div className="w-full max-w-2xl mx-auto relative min-h-[500px] mt-4 pt-12 pb-20">
          {/* Background Path */}
          <svg
            className="absolute top-12 left-0 w-full h-full pointer-events-none z-0"
            viewBox={`0 0 100 ${TOTAL_HEIGHT}`}
            preserveAspectRatio="none"
          >
            <path
              d={generatePath()}
              className="stroke-gray-300 dark:stroke-[#262e3b]"
              strokeWidth="15"
              fill="none"
              strokeLinecap="round"
            />
          </svg>

          {/* Topic Nodes */}
          <div
            className="relative z-10 w-full"
            style={{ height: `${TOTAL_HEIGHT}px` }}
          >
            {topics.map((topic, index) => {
              const isActive = index === activeStep;
              const isHovered = hoveredStep === index;
              const isFirstRow = index === 0;

              const xPos = getXPos(index);
              const yPos = index * STEP_HEIGHT;

              return (
                <div
                  key={topic.id || index}
                  onClick={() => {
                    setActiveStep(index);
                    setShowVideo(true);
                  }}
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                  className={`absolute transform -translate-x-1/2 w-32 flex flex-col items-center cursor-pointer ${
                    isHovered ? "z-50" : "z-20"
                  }`}
                  style={{ left: `${xPos}%`, top: `${yPos}px` }}
                >
                  {/* Tooltip */}
                  <div
                    className={`absolute w-64 transition-all duration-300 transform 
                    ${
                      isFirstRow
                        ? `top-full mt-4 ${
                            isHovered
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-90 pointer-events-none"
                          }`
                        : `bottom-full mb-4 ${
                            isHovered
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-90 pointer-events-none"
                          }`
                    }`}
                  >
                    <div className="bg-white p-2 rounded-2xl shadow-xl border text-center">
                      <div className="h-32 bg-gradient-to-tr from-yellow-400 to-green-500 rounded-xl mb-2 flex items-center justify-center">
                        <span className="text-4xl font-black text-white">
                          TOPIC
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-blue-600">
                        {topic.title || topic.name}
                      </h3>

                      {topic.description && (
                        <p className="text-xs text-gray-400 line-clamp-2 mt-1">
                          {topic.description}
                        </p>
                      )}

                      <div className="text-xs font-bold text-gray-400 mt-2">
                        Click To Play
                      </div>
                    </div>
                  </div>

                  {/* Glow */}
                  <div
                    className={`absolute w-32 h-32 rounded-full blur-xl 
                    bg-green-500/20 dark:bg-white/10
                    ${isHovered ? "opacity-100" : "opacity-0"}`}
                  />

                  {/* Button */}
                  <div
                    className={`relative w-20 h-20 rounded-3xl flex items-center justify-center transition-all
                      ${
                        isActive
                          ? "bg-yellow-400 shadow-[0_8px_0_#b45309]"
                          : "bg-green-600 shadow-[0_8px_0_#15803d]"
                      }
                      active:translate-y-2 active:shadow-none`}
                  >
                    {isActive ? (
                      <Star className="w-10 h-10 text-white fill-white" />
                    ) : (
                      <Play className="w-10 h-10 text-white fill-white ml-1" />
                    )}
                  </div>

                  {/* Label */}
                  <div className="mt-4 px-3 py-1 rounded-full text-xs font-bold bg-white text-gray-700 border">
                    {topic.title || topic.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        // === VIDEO VIEW ===
        <div className="w-full">
          <VideoPlayer />
        </div>
      )}
    </div>
  );
};

export default ArenaDetailsPage;

ArenaDetailsPage.getLayout = function getLayout(page) {
  return <DashboardLayout>{page}</DashboardLayout>;
};
