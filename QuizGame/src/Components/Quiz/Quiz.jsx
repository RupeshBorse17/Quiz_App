

import React, { useState, useRef } from 'react';
import './Quiz.css';
import { data } from '../../assets/data';

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const question = data[index];

  // Refs for options
  let options1 = useRef(null);
  let options2 = useRef(null);
  let options3 = useRef(null);
  let options4 = useRef(null);

  let option_array = [options1, options2, options3, options4];

  const checkAns = (e, ans) => {
    if (lock === false) {
      if (question.ans === ans) {
        e.target.classList.add('correct');
        setScore(score + 1);
      } else {
        e.target.classList.add('wrong');
        option_array[question.ans - 1].current.classList.add('correct');
      }
      setLock(true);
    }
  };

  const nextQuestion = () => {
    if (lock) {
      if (index < data.length - 1) {
        setIndex(index + 1);
        setLock(false);
        option_array.forEach(option => {
          option.current.classList.remove('correct', 'wrong');
        });
      } else {
        setShowResult(true);
      }
    }
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />

      {showResult ? (
        <div className="result">
          <h2>Quiz Completed 🎉</h2>
          <p>Your Score: {score} / {data.length}</p>
          <button onClick={() => window.location.reload()}>Restart</button>
        </div>
      ) : (
        <>
          <h2>{index + 1}. {question.question}</h2>
          <ul>
            <li ref={options1} onClick={(e) => checkAns(e, 1)}>{question.option1}</li>
            <li ref={options2} onClick={(e) => checkAns(e, 2)}>{question.option2}</li>
            <li ref={options3} onClick={(e) => checkAns(e, 3)}>{question.option3}</li>
            <li ref={options4} onClick={(e) => checkAns(e, 4)}>{question.option4}</li>
          </ul>
          <button onClick={nextQuestion}>Next</button>
          <div className="index">{index + 1} of {data.length} questions</div>
        </>
      )}
    </div>
  );
};

export default Quiz;

