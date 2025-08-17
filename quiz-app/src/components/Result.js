import React from "react";
 const Result = ({ score, total }) => { return ( <div className="result-card"> 
 <h2>Quiz Finished 🎉</h2> 
 <p>Your Score: {score} / {total}</p> 
 <button onClick={() => window.location.reload()}>Restart Quiz</button> </div> );
  }; 
 export default Result;

