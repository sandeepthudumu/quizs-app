import React from 'react'

const StartScreen = ({numQuestions ,dispatch}) => {
  return (
    <div className='start'>
        <h1>welcome to the react quiz</h1>
        <h4>{numQuestions} questions to test your react knowledge </h4>
        <button className='btn btn-ui' onClick={()=>dispatch({type:"start"})}>Lets start</button>
    </div>
  )
}

export default StartScreen