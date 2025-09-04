import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [fade, setFade] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/questions');
        if (!res.ok) throw new Error('Failed to fetch questions');
        const data = await res.json();
        setQuestions(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  const handleOptionSelect = (index) => {
    setSelectedOption(index);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    setFade(false); // start fade out

    setTimeout(() => {
      const currentQuestion = questions[currentIndex];
      setAnswers((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          selectedIndex: selectedOption,
          correctIndex: currentQuestion.correctIndex,
        },
      ]);
      setSelectedOption(null);

      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
      } else {
        navigate('/results', {
          state: {
            answers: [
              ...answers,
              {
                questionId: currentQuestion.id,
                selectedIndex: selectedOption,
                correctIndex: currentQuestion.correctIndex,
              },
            ],
            questions,
          },
        });
      }
      setFade(true); // fade in new question
    }, 300); // duration matches CSS transition
  };

  const handlePrevious = () => {
    if (currentIndex === 0) return;

    setFade(false);

    setTimeout(() => {
      setAnswers((prev) => prev.slice(0, -1));
      setCurrentIndex(currentIndex - 1);
      setSelectedOption(answers[answers.length - 1]?.selectedIndex ?? null);
      setFade(true);
    }, 300);
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold text-gray-700">
        Loading questions...
      </div>
    );
  if (error)
    return (
      <div className="flex items-center justify-center h-screen text-red-600 font-semibold">
        Error: {error}
      </div>
    );

  const currentQuestion = questions[currentIndex];
  const progressPercent = ((currentIndex) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-full sm:max-w-3xl p-4 sm:p-8 overflow-hidden">
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-8 overflow-hidden">
          <div
            className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        <div
          className={`mb-6 flex justify-between items-center transition-opacity duration-300 ${
            fade ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <h2 className="text-lg sm:text-2xl font-extrabold text-gray-800">
            Question {currentIndex + 1} / {questions.length}
          </h2>
          <div className="text-sm sm:text-lg font-semibold text-gray-600">
            Score: {answers.filter((a) => a.selectedIndex === a.correctIndex).length}
          </div>
        </div>

        <p
          className={`text-base sm:text-xl text-gray-700 mb-8 leading-relaxed transition-opacity duration-300 ${
            fade ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {currentQuestion.question}
        </p>

        <div
          className={`grid grid-cols-1 gap-4 transition-opacity duration-300 ${
            fade ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                className={`text-left p-5 rounded-xl border-2 font-semibold text-sm sm:text-lg transition
                  ${
                    isSelected
                      ? 'bg-purple-600 border-purple-700 text-white shadow-lg'
                      : 'bg-white border-gray-300 hover:bg-purple-100'
                  }`}
                aria-pressed={isSelected}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="flex justify-between mt-10">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className={`px-4 sm:px-8 py-2 sm:py-3 rounded-xl font-bold transition transform hover:scale-105
              ${
                currentIndex === 0
                  ? 'bg-gray-300 cursor-not-allowed text-gray-500 hover:scale-100'
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            disabled={selectedOption === null}
            className={`px-4 sm:px-8 py-2 sm:py-3 rounded-xl font-bold transition transform hover:scale-105
              ${
                selectedOption === null
                  ? 'bg-gray-300 cursor-not-allowed text-gray-500 hover:scale-100'
                  : 'bg-pink-600 text-white hover:bg-pink-700'
              }`}
          >
            {currentIndex + 1 === questions.length ? 'Submit' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
