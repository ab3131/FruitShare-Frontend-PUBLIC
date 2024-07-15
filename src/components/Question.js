import "./Question.css";
import React from 'react';

const Question = ({ask, answer}) => {
  return (
    <div className = 'question'>
    <h2>{ask}</h2>
          <h4>
            {answer}
        </h4>
    </div>
  );
};

export default Question;