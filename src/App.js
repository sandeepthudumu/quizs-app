import React, { useEffect, useReducer } from 'react';
import Headers from "./components/Header";
import Main from './components/Main';
import Loader from "./components/Loader";
import Error from "./components/Error";
import StartScreen from './components/StartScreen';
import Question from './components/Question';
import NextQuestion from './components/NextQuestion';
import Progress from './components/Progress';


const initialState = {
  questions: [],
  status: "loading", // loading, error, ready, active, finished
  index: 0,
  answer: null,
  points: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        questions: action.payload,
        status: "ready",
      };

    case "dataFailed":
      return {
        ...state,
        status: "error",
      };

    case "start":
      return {
        ...state,
        status: "active",
        index: 0,
     
      };

    case "newAnswer": {
      const question = state.questions[state.index];
      const isCorrect = action.payload === question.correctOption;

      return {
        ...state,
        answer: action.payload,
        point: isCorrect ? state.point + 1 : state.points,
      };
    };
    case "nextQuestion":
      return{
        ...state,index:state.index+1,
          answer: null
      }

    default:
      throw new Error("Unknown action");
  }
}

const App = () => {
  const [{ questions, status, index, answer,points }, dispatch] = useReducer(
    reducer,
    initialState
  );

  useEffect(() => {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch(() => dispatch({ type: "dataFailed" }));
  }, []);

  const numQuestions = questions.length;
  const maxpossiblePoints=questions.reduce((prev,curr)=>prev+curr.points,0)

  return (
    <div>
      <Headers />
      <Main>
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && (
          <StartScreen numQuestions={numQuestions} dispatch={dispatch} />
        )}
        {status === "active" && (
          <>
          <Progress index={index} numQuestions={numQuestions}
          points={points}
           maxpossiblePoints={maxpossiblePoints}
           answer={answer}
           />
          <Question
            question={questions[index]}
            dispatch={dispatch}
            answer={answer}
          />
            <NextQuestion dispatch={dispatch} answer={answer}/></>
          
        )}
      
      </Main>
    </div>
  );
};

export default App;
