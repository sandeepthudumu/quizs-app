import React from 'react';

const Options = ({ question, dispatch, answer }) => {
  const hasAnswered = answer !== null;

  return (
    <div className="options">
      {question.options.map((option, index) => {
        const isCorrect = index === question.correctOption;
        const isWrong = hasAnswered && index === answer && !isCorrect;

        return (
          <button
            key={index}
            className={`btn btn-option 
              ${hasAnswered && isCorrect ? 'correct' : ''} 
              ${isWrong ? 'wrong' : ''}
            `}
            onClick={() => dispatch({ type: 'newAnswer', payload: index })}
            disabled={hasAnswered}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
};

export default Options;
