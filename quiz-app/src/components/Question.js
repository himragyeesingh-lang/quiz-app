import React from "react";

const Question = ({ data, current, total, onAnswer }) => {
  return (
    <div className="question-card">
      <h2>Question {current} of {total}</h2>
      <p>{data.question}</p>
      <div className="options">
        {data.options.map((option, i) => (
          <button key={i} onClick={() => onAnswer(option)}>
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Question;

