import React, { useState } from 'react';
import { ExamQuestion } from '../types';
import MarkdownRenderer from './MarkdownRenderer';

interface ExamRendererProps {
  questions: ExamQuestion[];
  onAddQuestion: () => void;
  isAddingQuestion: boolean;
}

const ExamRenderer: React.FC<ExamRendererProps> = ({ questions, onAddQuestion, isAddingQuestion }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionChange = (option: string) => {
    setUserAnswers(prev => ({ ...prev, [currentQuestionIndex]: option }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResults(false);
  };

  const getResultOptionClass = (questionIndex: number, option: string) => {
    const correctAnswer = questions[questionIndex].answer;
    const baseClass = 'border';
    if (option === correctAnswer) {
      return `${baseClass} border-green-500 bg-green-100 dark:bg-green-900/30`;
    }
    if (userAnswers[questionIndex] === option) {
      return `${baseClass} border-red-500 bg-red-100 dark:bg-red-900/30`;
    }
    return `${baseClass} border-gray-200 dark:border-gray-700`;
  };

  const calculateScore = () => {
    return questions.reduce((score, question, index) => {
      return userAnswers[index] === question.answer ? score + 1 : score;
    }, 0);
  };

  if (showResults) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50">Exam Results</h3>
          <div className="text-lg font-bold text-gray-900 dark:text-gray-50">
            Score: <span className="text-blue-600 dark:text-blue-500">{calculateScore()} / {questions.length}</span>
          </div>
        </div>

        {questions.map((q, qIndex) => (
          <div key={qIndex} className="bg-gray-50 dark:bg-gray-900 p-4 rounded-md border border-gray-200 dark:border-gray-700">
            <p className="font-semibold text-gray-900 dark:text-gray-50 mb-3">{qIndex + 1}. {q.question}</p>
            <div className="space-y-2">
              {q.options.map((option, oIndex) => (
                <div
                  key={oIndex}
                  className={`flex items-center p-3 rounded-md ${getResultOptionClass(qIndex, option)}`}
                >
                  <span className="mr-3 text-blue-600 dark:text-blue-500 font-bold">
                    {userAnswers[qIndex] === option ? '●' : '○'}
                  </span>
                  <span>{option}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-green-600 dark:text-green-400">Correct Answer: {q.answer}</p>
            {q.explanation && (
                <div className="mt-4 pt-3 border-t border-gray-200/80 dark:border-gray-700/80">
                    <p className="font-semibold text-sm text-blue-600 dark:text-blue-500 mb-1">Explanation</p>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <MarkdownRenderer content={q.explanation} />
                    </div>
                </div>
            )}
          </div>
        ))}

        <div className="mt-6">
          <button
            onClick={handleReset}
            className="w-full bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors hover:bg-blue-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
        <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
      </div>
      <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-md border border-gray-200 dark:border-gray-700">
        <p className="font-semibold text-gray-900 dark:text-gray-50 mb-3 text-lg">{currentQuestion.question}</p>
        <div className="space-y-3">
          {currentQuestion.options.map((option, oIndex) => (
            <label
              key={oIndex}
              className={`flex items-center p-3 rounded-md border transition-colors cursor-pointer ${userAnswers[currentQuestionIndex] === option ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-600 hover:border-blue-500'}`}
            >
              <input
                type="radio"
                name={`question-${currentQuestionIndex}`}
                value={option}
                checked={userAnswers[currentQuestionIndex] === option}
                onChange={() => handleOptionChange(option)}
                className="mr-3 h-4 w-4 text-blue-600 bg-transparent border-gray-300 dark:border-gray-600 focus:ring-blue-500"
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="mt-6">
        {currentQuestionIndex < questions.length - 1 ? (
          <button
            onClick={handleNext}
            disabled={!userAnswers[currentQuestionIndex]}
            className="w-full bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors hover:bg-blue-600 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => setShowResults(true)}
              disabled={!userAnswers[currentQuestionIndex] || isAddingQuestion}
              className="flex-1 bg-blue-600 text-white font-bold py-3 px-6 rounded-md transition-colors hover:bg-blue-500 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
            >
              Finish Exam
            </button>
            <button
              onClick={onAddQuestion}
              disabled={!userAnswers[currentQuestionIndex] || isAddingQuestion}
              className="flex-1 bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors hover:bg-blue-600 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed flex justify-center items-center"
            >
              {isAddingQuestion ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Adding...
                </>
              ) : (
                'Add 5 More Questions'
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExamRenderer;