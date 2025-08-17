import React, { useState } from "react";
import Question from "./Question";
import Result from "./Result";

const Quiz = () => {
  const questions = [
    { question: "What is the capital of France?", options: ["Berlin","Madrid","Paris","Lisbon"], answer: "Paris" },
    { question: "Who developed React.js?", options: ["Google","Facebook","Microsoft","Twitter"], answer: "Facebook" },
    { question: "What is 2 + 2?", options: ["3","4","5","22"], answer: "4" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[currentIndex].answer) setScore((s) => s + 1);
    if (currentIndex + 1 < questions.length) setCurrentIndex((i) => i + 1);
    else setIsFinished(true);
  };

  return (
    <div className="quiz-container">
      {!isFinished ? (
        <Question
          data={questions[currentIndex]}
          current={currentIndex + 1}
          total={questions.length}
          onAnswer={handleAnswer}
        />
      ) : (
        <Result score={score} total={questions.length} />
      )}
    </div>
  );
};

export default Quiz;
