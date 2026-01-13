import React, { useEffect, useState } from 'react';

export default function QuizPlayer({ questions }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);

  const currentQuestion = questions?.[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setSelectedOption(null);
    setTimeLeft(60);
    setCurrentIndex(prev => prev + 1);
  };

  if (!currentQuestion) return <p className="text-gray-900 dark:text-white p-8">No questions found.</p>;

  return (
    // FIX 1: Main Background & Text Color
    <div className="w-full min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white flex flex-col items-center p-4 sm:p-6 transition-colors duration-300">
      <div className="w-full max-w-md flex flex-col items-center">
        {/* FIX 2: Timer Color (Darker green for Light Mode visibility) */}
        <div className="text-green-600 dark:text-green-400 text-4xl font-bold my-8">
        {Math.floor(timeLeft / 60)}:{timeLeft % 60 < 10 ? `0${timeLeft % 60}` : timeLeft % 60}
        </div>

        {/* FIX 3: Question Text */}
        <div className="text-gray-900 dark:text-white text-xl sm:text-2xl mb-8 w-full font-medium">
          {currentIndex + 1}. {currentQuestion.title}
        </div>

        <div className="w-full space-y-4">
          {currentQuestion.options.map((option) => (
            <button
            key={option.id}
            // FIX 4: Button Styles for Light/Dark
            className={`w-full border rounded-lg py-4 text-xl transition-all duration-200 ${
              selectedOption?.id === option.id
                // Selected State:
                // Light Mode: Black BG, White Text
                // Dark Mode: White BG, Black Text
                ? 'bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-black dark:border-white shadow-md scale-[1.02]' 
                // Unselected State:
                // Light Mode: White BG, Gray Text, Light Border
                // Dark Mode: Transparent BG, White Text, Gray Border
                : 'bg-white dark:bg-transparent text-gray-700 dark:text-white border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-500'
            }`}
            onClick={() => setSelectedOption(option)}
          >
            {option.value}
          </button>
          ))}
        </div>

        {selectedOption && (
          <button
            onClick={handleNext}
            className="w-full bg-green-600 hover:bg-green-700 text-white text-xl font-semibold py-4 mt-8 rounded-lg transition-colors shadow-lg shadow-green-600/20"          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}