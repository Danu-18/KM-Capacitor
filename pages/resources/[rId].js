import { useState } from "react";
import { useRouter } from "next/router";
import DashboardLayout from "../../layouts/dashboard";
import { LearningCard } from "../../components/LearningCard";
import { XIcon, HelpCircleIcon } from "lucide-react";
import TeachModePlayer from "../../components/Teachmode/index";
import SimpleVideoPlayer from "../../components/Teachmode/videoonly";
import QuizOnly from "../../components/Teachmode/quizonly"; // 🆕 New quiz overlay component
import { useGetArenaDetailsQuery } from "../../redux/apis/arenaApi";

export default function Resources() {
  const router = useRouter();
  const [showHelp, setShowHelp] = useState(false);
  const [mode, setMode] = useState(null); // "video" | "quiz" | "interactive" | null

  const arenaId = "13";
  const { data: arena } = useGetArenaDetailsQuery(arenaId, { skip: !arenaId });
  console.log(data, "arena data");

  const videoUrl =
    "https://player.vimeo.com/progressive_redirect/playback/736482943/rendition/720p/file.mp4?loc=external&signature=224b2a2eb348818a923e136070615cb62cb11644c7ed4a45a08c027c4015eaa9";
  const quizId = 3;

  // 🎬 Watch Video Mode
  if (mode === "video") {
    return (
      <SimpleVideoPlayer
        videoUrl={videoUrl}
        autoplay={true}
        onBack={() => setMode(null)}
      />
    );
  }

  // 🧠 Take Quiz Mode (Quiz Overlay Only)
  if (mode === "quiz") {
    return <QuizOnly quizId={quizId} onBack={() => setMode(null)} />;
  }

  // 🧩 Interactive Lesson Mode (Video + Quiz)
  if (mode === "interactive") {
    return (
      <TeachModePlayer
        videoUrl={videoUrl}
        quizId={quizId}
        autoplay={true}
        onBack={() => setMode(null)}
      />
    );
  }

  // 🏠 Default Resources UI
  return (
    <div className="relative flex flex-col w-full min-h-screen bg-black text-white">
      {/* Top-right icons */}
      <div className="absolute top-4 right-4 flex items-center gap-3">
        <div
          onClick={() => setShowHelp(true)}
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-gray-700 flex items-center justify-center cursor-pointer hover:bg-gray-800 transition"
        >
          <HelpCircleIcon size={18} className="text-gray-300" />
        </div>

        <div
          onClick={() => router.back()}
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-gray-700 flex items-center justify-center cursor-pointer hover:bg-gray-800 transition"
        >
          <XIcon size={18} className="text-gray-300" />
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 sm:px-6 py-6 sm:py-8">
        <div className="w-full max-w-6xl flex flex-col md:flex-row gap-4 sm:gap-6 justify-center">
          <LearningCard
            title="Watch Video"
            description="Complete video lesson without interruptions"
            gradient="from-red-400 to-red-500"
            onClick={() => setMode("video")}
          />
          <LearningCard
            title="Take Quiz"
            description="Answer questions to test your understanding"
            gradient="from-emerald-500 to-green-500"
            onClick={() => setMode("quiz")} // 🆕 triggers QuizOnly
          />
          <LearningCard
            title="Interactive Lesson"
            description="Combined video and quiz for better retention"
            gradient="from-sky-500 to-blue-500"
            onClick={() => setMode("interactive")}
          />
        </div>
      </main>

      {/* Help popup */}
      {showHelp && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-gray-900 p-6 rounded-2xl shadow-xl text-center max-w-md">
            <h2 className="text-lg font-semibold mb-2">Need Help?</h2>
            <p className="text-sm text-gray-300 mb-4">
              This dashboard lets you watch lessons, take quizzes, or join
              interactive learning sessions.
            </p>
            <button
              onClick={() => setShowHelp(false)}
              className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-700"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
