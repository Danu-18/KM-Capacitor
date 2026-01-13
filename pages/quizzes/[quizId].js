import DashboardLayout from "../../layouts/dashboard";
import { ArrowLeft } from "lucide-react";
import {
  useGetQuizByIdQuery,
  useGetQuizQuestionsQuery,
} from "../../redux/apis/muqablaApi";
import { skipToken } from "@reduxjs/toolkit/query/react";
import { useState } from "react";
import QuizPlayer from "../../components/QuizPlayer";
import Link from "next/link";
import { useRouter } from "next/router";

export default function QuizDetailsPage() {
  const router = useRouter();
  const [startQuiz, setStartQuiz] = useState(false);
  const quizId = router.query.quizId;

  const {
    data: quizData,
    isFetching: isFetchingQuiz,
    isError: quizError,
  } = useGetQuizByIdQuery(quizId ?? skipToken);

  const {
    data: questions,
    isLoading: isLoadingQuestions,
    isError: questionsError,
  } = useGetQuizQuestionsQuery(startQuiz && quizId ? quizId : skipToken);

  // Loading State
  if (isFetchingQuiz || !quizData) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white flex items-center justify-center transition-colors duration-300">
        <p className="text-xl">Loading quiz details...</p>
      </div>
    );
  }

  if (startQuiz) {
    // Questions Loading State
    if (isLoadingQuestions) {
      return (
        <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white flex items-center justify-center transition-colors duration-300">
          <p className="text-xl">Loading quiz questions...</p>
        </div>
      );
    }

    // Questions Error State
    if (questionsError || !questions || questions.length === 0) {
      return (
        <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white flex items-center justify-center transition-colors duration-300">
          <p className="text-xl text-red-500">Failed to load quiz questions.</p>
        </div>
      );
    }

    return <QuizPlayer questions={questions} />;
  }

  return (
    // FIX 1: Main Container Background & Text
    <div className="bg-gray-50 dark:bg-black text-gray-900 dark:text-white min-h-screen flex flex-col transition-colors duration-300">
      <div className="flex-1 p-4 max-w-2xl mx-auto w-full">
        <Link
          className="mb-8 block text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
          href="/quizzes"
        >
          <ArrowLeft size={28} />
        </Link>

        {/* FIX 2: Header Typography */}
        <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
          {quizData.name || "Untitled"}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          {quizData.description || "No description"}
        </p>

        {/* FIX 3: Rewards Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 mb-8 border border-gray-200 dark:border-none shadow-sm transition-colors duration-300">
          <h2 className="text-2xl mb-4 font-semibold text-gray-900 dark:text-white">
            Rewards
          </h2>
          <div className="flex justify-between">
            {/* Points UI */}
            <div className="flex items-center">
              <div className="relative w-12 h-12 mr-4">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    className="stroke-gray-200 dark:stroke-gray-700"
                    strokeWidth="10"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    // Dynamic stroke color for the progress ring
                    className="stroke-green-600 dark:stroke-white transition-colors"
                    strokeWidth="10"
                    strokeDasharray="283"
                    strokeDashoffset="70"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-8 bg-green-600 dark:bg-white transform rotate-45 transition-colors"></div>
                </div>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Points earned
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  100 Points
                </p>
              </div>
            </div>

            {/* Silver Coins UI */}
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center mr-4 transition-colors">
                <div className="w-8 h-8 bg-gray-400 dark:bg-gray-400 rounded-full"></div>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Silver coins earned
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  10 Silver Coins
                </p>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl mb-4 font-semibold text-gray-900 dark:text-white">
          Instructions
        </h2>
        <ul className="mb-8 space-y-6">
          <li className="flex items-start">
            {/* FIX 4: Bullet point colors */}
            <span className="h-2 w-2 rounded-full bg-gray-400 dark:bg-white mt-2 mr-4 shrink-0"></span>
            <span className="text-gray-600 dark:text-gray-400">
              Answer all questions honestly
            </span>
          </li>
          <li className="flex items-start">
            <span className="h-2 w-2 rounded-full bg-gray-400 dark:bg-white mt-2 mr-4 shrink-0"></span>
            <span className="text-gray-600 dark:text-gray-400">
              Each correct answer gives you points
            </span>
          </li>
          <li className="flex items-start">
            <span className="h-2 w-2 rounded-full bg-gray-400 dark:bg-white mt-2 mr-4 shrink-0"></span>
            <span className="text-gray-600 dark:text-gray-400">
              You can retry quizzes anytime
            </span>
          </li>
          <li className="flex items-start">
            <span className="h-2 w-2 rounded-full bg-gray-400 dark:bg-white mt-2 mr-4 shrink-0"></span>
            <span className="text-gray-600 dark:text-gray-400">
              Have fun and challenge friends!
            </span>
          </li>
        </ul>

        <button
          className="w-full py-4 bg-green-600 hover:bg-green-700 text-white text-xl rounded-lg mb-8 transition-colors font-semibold shadow-lg shadow-green-600/20"
          onClick={() => setStartQuiz(true)}
        >
          Start Playing
        </button>
      </div>
    </div>
  );
}

QuizDetailsPage.getLayout = function getLayout(page) {
  return <DashboardLayout>{page}</DashboardLayout>;
};
