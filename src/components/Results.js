import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/solid';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { answers, questions } = location.state || {};

  if (!answers || !questions) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
        <p className="text-white text-xl font-semibold mb-6">
          No results to show. Please take the quiz first.
        </p>
        <button
          onClick={() => navigate('/quiz')}
          className="px-8 py-3 bg-white rounded-full font-bold text-purple-700 hover:bg-purple-100 transition"
        >
          Go to Quiz
        </button>
      </div>
    );
  }

  const score = answers.filter((a) => a.selectedIndex === a.correctIndex).length;

  const handleRestart = () => {
    navigate('/quiz', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 flex flex-col items-center p-4 sm:p-6">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-full sm:max-w-4xl p-4 sm:p-10 overflow-hidden">
        <h2 className="text-xl sm:text-4xl font-extrabold text-center text-gray-800 mb-10">
          Your Score: {score} / {questions.length}
        </h2>

        <div className="space-y-4 sm:space-y-6">
          {answers.map(({ questionId, selectedIndex, correctIndex }, idx) => {
            const question = questions.find((q) => q.id === questionId);
            const isCorrect = selectedIndex === correctIndex;
            return (
              <div
                key={questionId}
                className={`p-3 sm:p-6 rounded-xl border-4 flex flex-wrap sm:flex-nowrap items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4
                  ${isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}
                  transform transition-transform duration-300 hover:scale-105`}
              >
                {isCorrect ? (
                  <CheckCircleIcon className="w-8 sm:w-10 h-8 sm:h-10 text-green-500 flex-shrink-0" />
                ) : (
                  <XCircleIcon className="w-8 sm:w-10 h-8 sm:h-10 text-red-500 flex-shrink-0" />
                )}
                <div className="text-sm sm:text-base">
                  <p className="font-semibold text-gray-800">
                    {idx + 1}. {question.question}
                  </p>
                  <p className={isCorrect ? 'text-green-700' : 'text-red-700'}>
                    Your answer: {question.options[selectedIndex] || 'No answer'}
                  </p>
                  {!isCorrect && (
                    <p className="text-green-700">
                      Correct answer: {question.options[correctIndex]}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={handleRestart}
            className="px-4 sm:px-12 py-2 sm:py-4 bg-purple-700 text-white rounded-full font-extrabold text-sm sm:text-lg hover:bg-purple-800 transition transform hover:scale-105"
          >
            Restart Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
