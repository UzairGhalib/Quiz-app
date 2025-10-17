import React, { useState } from "react";

const questions = [
  {
    questionText: "Who is the founder of Pakistan?",
    answerOptions: [
      { answerText: "Allama Iqbal", isCorrect: false },
      { answerText: "Quaid-e-Azam Muhammad Ali Jinnah", isCorrect: true },
      { answerText: "Liaquat Ali Khan", isCorrect: false },
      { answerText: "Sir Syed Ahmed Khan", isCorrect: false },
    ],
  },
  {
    questionText: "What is the national language of Pakistan?",
    answerOptions: [
      { answerText: "Punjabi", isCorrect: false },
      { answerText: "Sindhi", isCorrect: false },
      { answerText: "Urdu", isCorrect: true },
      { answerText: "Pashto", isCorrect: false },
    ],
  },
  {
    questionText: "In which year did Pakistan gain independence?",
    answerOptions: [
      { answerText: "1940", isCorrect: false },
      { answerText: "1945", isCorrect: false },
      { answerText: "1947", isCorrect: true },
      { answerText: "1950", isCorrect: false },
    ],
  },
  {
    questionText: "What is the national sport of Pakistan?",
    answerOptions: [
      { answerText: "Cricket", isCorrect: false },
      { answerText: "Hockey", isCorrect: true },
      { answerText: "Football", isCorrect: false },
      { answerText: "Kabaddi", isCorrect: false },
    ],
  },
  {
    questionText: "Which city is called the 'City of Lights'?",
    answerOptions: [
      { answerText: "Islamabad", isCorrect: false },
      { answerText: "Lahore", isCorrect: false },
      { answerText: "Karachi", isCorrect: true },
      { answerText: "Peshawar", isCorrect: false },
    ],
  },
  {
    questionText: "Which is the highest mountain in Pakistan?",
    answerOptions: [
      { answerText: "Nanga Parbat", isCorrect: false },
      { answerText: "Mount Everest", isCorrect: false },
      { answerText: "K2", isCorrect: true },
      { answerText: "Rakaposhi", isCorrect: false },
    ],
  },
];

const App = () => {
  const [currentquest, setcurrentquest] = useState(0);
  const [answer, setAnswer] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showscore, setShoescore] = useState(false);

  const handleAnswer = (index, isCorrect) => {
    setAnswer(true);
    setSelectedAnswer(index);
    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const NextQuest = () => {
    setAnswer(false);
    setSelectedAnswer(null);
    if (currentquest < questions.length - 1) {
      setcurrentquest(currentquest + 1);
    } else {
      setShoescore(true);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-full max-w-lg bg-white p-5 rounded shadow-lg">
        <div className="p-2 border text-center font-bold mb-2 text-xl text-red-600 bg-gray-300">
          Quiz App
        </div>

        {showscore ? (
           
          <div className="text-center">
            <h2 className="text-2xl font-bold text-green-600">Quiz Completed!</h2>
            <p className="mt-4 text-lg">
              Your Score: <span className="font-bold">{score}</span> /{" "}
              {questions.length}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4">{questions[currentquest].questionText}</div>

             
            {questions[currentquest].answerOptions.map((option, index) => (
              <button
                key={index}
                className={`block w-full p-2 mt-2 rounded border hover:bg-gray-200 ${
                  answer
                    ? option.isCorrect
                      ? "bg-green-200"
                      : selectedAnswer === index
                      ? "bg-red-300"
                      : ""
                    : ""
                }`}
                onClick={() => handleAnswer(index, option.isCorrect)}
                disabled={answer}
              >
                {option.answerText}
              </button>
            ))}

             
            <button
              className={`${
                answer ? "bg-green-500" : "bg-green-300"
              } block w-full text-white p-2 rounded mt-4`}
              onClick={NextQuest}
              disabled={!answer}
            >
              {currentquest === questions.length - 1
                ? "Finish Quiz"
                : "Next Question"}
            </button>

           
            <p className="text-center text-gray-400 text-sm mt-2">
              Question {currentquest + 1} of {questions.length}
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default App;
