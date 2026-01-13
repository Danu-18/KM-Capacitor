import { useEffect, useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import { useRouter } from "next/router";
import { useGetQuizQuestionsQuery } from "../../redux/apis/muqablaApi";

export default function QuizOnlyPlayer({ quizId, onBack }) {
  const router = useRouter();
  const { data: questionsRaw, isLoading } = useGetQuizQuestionsQuery(quizId);

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answered, setAnswered] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  // Map questions properly
  useEffect(() => {
    if (!questionsRaw || questionsRaw.length === 0) return;
    const mapped = questionsRaw.map((q) => {
      const choices = (q.options || []).map((o) => o.value);
      const correctIndex = q.options.findIndex((o) => o.is_correct);
      return {
        id: q.id,
        question: q.title,
        choices,
        correctIndex: correctIndex >= 0 ? correctIndex : 0,
      };
    });
    setQuestions(mapped);
  }, [questionsRaw]);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (choiceIdx) => {
    if (choiceIdx === currentQuestion.correctIndex) {
      setFeedback({ message: "✅ Correct! Great job!", type: "correct" });
      setAnswered({ ...answered, [currentQuestion.id]: true });

      setTimeout(() => {
        setFeedback(null);
        setWrongAnswers([]);
        if (currentIndex < questions.length - 1) {
          setCurrentIndex(currentIndex + 1);
        }
      }, 1000);
    } else {
      if (!wrongAnswers.includes(choiceIdx)) {
        setWrongAnswers([...wrongAnswers, choiceIdx]);
      }
      setFeedback({
        message: "❌ Oh no! That’s not correct. Try again!",
        type: "wrong",
      });
    }
  };

  const jumpToQuestion = (index) => {
    setCurrentIndex(index);
    setFeedback(null);
    setWrongAnswers([]);
  };

  if (isLoading) return <p>Loading quiz...</p>;
  if (!currentQuestion) return <p>No questions found.</p>;

  return (
    <div className="relative w-full min-h-screen bg-black flex flex-col items-center justify-center text-white p-6">
      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-50">
        <button
          onClick={onBack || (() => router.back())}
          className="flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        <button
          onClick={() => router.reload()}
          className="flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 transition-all"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Quiz Number Navigation */}
      <div className="flex space-x-2 mb-8 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mt-16">
        {questions.map((q, i) => (
          <button
            key={q.id}
            onClick={() => jumpToQuestion(i)}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
              i === currentIndex
                ? "bg-blue-600 text-white scale-110"
                : answered[q.id]
                ? "bg-green-500 text-white"
                : "bg-gray-600 text-gray-300 hover:bg-gray-500"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Quiz Card */}
      <div className="bg-white text-gray-900 rounded-xl shadow-xl p-6 max-w-2xl w-full text-center relative">
        <h2 className="text-lg md:text-xl font-semibold mb-6">
          {currentQuestion.question}
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-4">
          {currentQuestion.choices.map((choice, idx) => {
            const isCorrect = idx === currentQuestion.correctIndex;
            const isWrong = wrongAnswers.includes(idx);

            let btnClass =
              "bg-gray-100 text-gray-900 hover:bg-blue-500 hover:text-white";

            if (isWrong) btnClass = "bg-red-500 text-white";
            if (feedback?.type === "correct" && isCorrect)
              btnClass = "bg-green-500 text-white";

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={feedback?.type === "correct"}
                className={`min-w-[120px] py-2 px-4 rounded-lg shadow transition-all duration-300 ${btnClass}`}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div
            className={`mt-4 py-2 px-4 rounded-md font-medium ${
              feedback.type === "wrong"
                ? "bg-red-500 text-white"
                : "bg-green-500 text-white"
            }`}
          >
            {feedback.message}
          </div>
        )}
      </div>
    </div>
  );
}
