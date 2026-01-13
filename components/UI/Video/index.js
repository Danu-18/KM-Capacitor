import { useRouter } from "next/router";
import { useEffect, useState, useRef } from "react";
import { PlayIcon, ChevronDown, ChevronUp } from "lucide-react";
import { LearningCard } from "../../LearningCard";
import TeachModePlayer from "../../Teachmode/index";
import QuizOnly from "../../Teachmode/quizonly";
// import { usePopularTopicsQuery } from "../../../redux/apis/muqablaApi";
import { useGetArenaDetailsQuery } from "../../../redux/apis/arenaApi";
import { usePopularTopicsVideosQuery } from "../../../redux/apis/muqablaApi";

export default function VideoPlayer({
  src = "https://www.w3schools.com/html/mov_bbb.mp4",
  poster = "",
  type = "video/mp4",
}) {
  const [activeTab] = useState("video");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showModes, setShowModes] = useState(false);
  const [mode, setMode] = useState(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const router = useRouter();
  const { arenaId } = router.query;

  // ✅ FETCH TOPICS DIRECTLY (NO ZONES)
  const { data: arenaData, isLoading } = useGetArenaDetailsQuery(arenaId, {
    skip: !arenaId,
  });
  // FETCH ON TOPICS ID VIDEOS
  const { data: videoData, isLoading: isLoadingVideos } =
    usePopularTopicsVideosQuery(selectedTopic?.id, {
      skip: !selectedTopic?.id,
    });

  console.log(arenaData, "arenaData");
  console.log(videoData?.data?.[0]?.video_url, "popularTopicsVideos");
  console.log(selectedTopic?.name);

  const fullscreenRef = useRef(null);

  const videoUrl =
    videoData?.[0]?.video_url ||
    videoData?.data?.[0]?.video_url ||
    "https://player.vimeo.com/progressive_redirect/playback/736482943/rendition/720p/file.mp4";

  const quizId = 3;

  // Reset state on arena change
  useEffect(() => {
    setSelectedTopic(null);
    setShowModes(false);
    setMode(null);
  }, [arenaId]);

  // 🎬 Fullscreen overlay
  if (mode) {
    return (
      <div
        ref={fullscreenRef}
        className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
      >
        {mode === "player" && (
          <TeachModePlayer
            videoUrl={videoUrl}
            quizId={quizId}
            autoplay
            onBack={() => setMode(null)}
            isInteractive={isInteractive}
            onToggleInteractive={() => setIsInteractive((prev) => !prev)}
          />
        )}

        {mode === "quiz" && (
          <QuizOnly quizId={quizId} onBack={() => setMode(null)} />
        )}
      </div>
    );
  }

  const topics = arenaData || [];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white transition-colors">
      <main className="container mx-auto px-4 py-8">
        {/* MODE CARDS */}
        {showModes && selectedTopic && (
          <div className="flex flex-col md:flex-row gap-6 justify-center mb-8">
            <LearningCard
              title="Watch Video"
              description="Complete video lesson on this topic"
              gradient="from-red-400 to-red-500"
              onClick={() => {
                setIsInteractive(false);
                setMode("player");
              }}
            />
            <LearningCard
              title="Take Quiz"
              description="Answer questions to test your understanding"
              gradient="from-emerald-500 to-green-500"
              onClick={() => setMode("quiz")}
            />
          </div>
        )}

        {/* CONTENT */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          {activeTab === "video" && (
            <div className="space-y-4">
              <h3 className="text-xl font-medium text-blue-600 dark:text-blue-300">
                Topics
              </h3>

              <p className="text-gray-600 dark:text-gray-300">
                {selectedTopic ? (
                  <>
                    <strong className="text-gray-900 dark:text-white">
                      {selectedTopic.name}
                    </strong>
                    <br />
                    {selectedTopic.description}
                  </>
                ) : (
                  "Select a topic to start learning."
                )}
              </p>

              {/* TOPICS ACCORDION */}
              {isLoading ? (
                <p className="text-gray-500">Loading topics...</p>
              ) : (
                <TopicsAccordion
                  topics={topics}
                  selectedTopic={selectedTopic}
                  onSelect={(topic) => {
                    setSelectedTopic(topic);
                    setShowModes(true);
                  }}
                />
              )}
            </div>
          )}

          <div className="mt-8">
            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold text-lg">
              Get Subscription
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ============================= */
/* TOPICS ACCORDION (NO ZONES)   */
/* ============================= */

function TopicsAccordion({ topics, onSelect, selectedTopic }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-md px-4 py-3 dark:bg-gray-700 dark:border-gray-600">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between"
      >
        <div className="flex items-center space-x-2">
          <PlayIcon className="text-blue-500" size={18} />
          <span className="font-medium">All Topics</span>
        </div>
        {open ? <ChevronUp /> : <ChevronDown />}
      </button>

      {open && (
        <div className="mt-3 pl-6 space-y-3">
          {topics.map((topic) => (
            <div
              key={topic.id}
              onClick={() => onSelect(topic)}
              className={`cursor-pointer transition-colors ${
                selectedTopic?.id === topic.id
                  ? "text-blue-600 dark:text-blue-400 font-medium"
                  : "hover:text-blue-600"
              }`}
            >
              <div className="font-medium">{topic.name}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {topic.description}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
