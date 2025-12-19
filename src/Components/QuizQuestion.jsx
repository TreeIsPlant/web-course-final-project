import React, { useEffect, useState } from 'react'

function QuizQuestion(props) {
  const [shuffledAnswersContainer, setShuffledAnswersContainer] = useState({})
  const [answersToDisplay, setAnswersToDisplay] = useState([])
  const [userAnswers, setUserAnswers] = useState({})
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(300)

  function HTMLdecode(html){
    const text = document.createElement("textarea")
    text.innerHTML = html
    return text.innerText
  }
  function shuffle(array) {
    let arrayCopy = [...array]
    let currentIndex = arrayCopy.length;
    while (currentIndex != 0) {
      let randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [arrayCopy[currentIndex], arrayCopy[randomIndex]] = [
        arrayCopy[randomIndex], arrayCopy[currentIndex]];
    }
    return arrayCopy
  }

  const getAnsForCurrentQues = () =>{
    const currentQuestionInd = props.questionIn
    const alreadyShuffled = shuffledAnswersContainer[currentQuestionInd]

    if(alreadyShuffled){
      return alreadyShuffled
     }

    const currentQuestionData = props.quizData.results[currentQuestionInd]
    const unshuffledAnswers = [
      currentQuestionData.correct_answer,
      currentQuestionData.incorrect_answers[0],
      currentQuestionData.incorrect_answers[1],
      currentQuestionData.incorrect_answers[2]
    ]

    const shuffledAnswers = shuffle(unshuffledAnswers)

    setShuffledAnswersContainer(prevAns =>({
      ...prevAns,
      [currentQuestionInd]: shuffledAnswers
    }
  ))
  return shuffledAnswers
  }
useEffect(() =>{
  setAnswersToDisplay(getAnsForCurrentQues())

}, [props.questionIn])


  const answerClick = (answer) =>{
    const currentQuestionInd = props.questionIn

    if(userAnswers[currentQuestionInd]){
      return
    }

    setUserAnswers(prevAns => ({
      ...prevAns,
      [currentQuestionInd]: answer
    }))

    if(answer === HTMLdecode(props.quizData.results[currentQuestionInd].correct_answer)){
      setScore(score + 1)
    }
  }

  const getButtonStyle = (answer) => {
    const currentQuestionInd = props.questionIn
    const userAnswer = userAnswers[currentQuestionInd]
    const correctAnswer = HTMLdecode(props.quizData.results[currentQuestionInd].correct_answer)
    if(!userAnswer){
      return "optbtn"
    }

    if(answer === correctAnswer){
      
      return "optbtn after:!bg-green-500"
    }

    if(answer === userAnswer){
      return "optbtn after:!bg-red-500"
    }

    return "optbtn opacity-50"
  }
  

  const Next = () =>{
    if(props.questionIn < 14){
     props.setQuestionIn(props.questionIn + 1)
  }
  }

  const Back = () =>{
    if(props.questionIn > 0){
      props.setQuestionIn(props.questionIn - 1)
    }
  }

  const endQuiz = () =>{
    props.show()
    props.passScore(score)
  }


  useEffect(() =>{
    if(timeLeft <= 0){
      props.show()
      props.passScore(score)
      return
    }

    const timer = setInterval(() =>{
      setTimeLeft(timeLeft - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  const formatTime = (timeLeftInSeconds) =>{
    const minutes = Math.floor(timeLeftInSeconds/60)
    const seconds = timeLeftInSeconds % 60

    return `${minutes}:${seconds.toString().padStart(2, "0")}`

  }

  return (
    
    <div className='flex flex-col w-[600px] z-10'>
      <div name="Timer" className='absolute border-2 rounded-md border-white w-[120px] h-[50px] left-[200px] top-[70px]  items-center text-center flex justify-center text-[25px]' >0{formatTime(timeLeft)}</div>
      <div name="Question" className='mb-11 bg-white text-black break-words w-full h-[200px] mt-[-100px] p-5 text-center flex flex-col justify-center font-semibold text-[27px] rounded-xl'>{HTMLdecode(props.quizData.results[props.questionIn].question)}</div>
      <div name="Option Buttons" className='grid grid-rows-2 grid-cols-2 gap-3 mt-10 break-words'>
        <button className={getButtonStyle(answersToDisplay[0])} onClick={() => answerClick(HTMLdecode(answersToDisplay[0]))}>{HTMLdecode(answersToDisplay[0])}</button>
        <button className={getButtonStyle(answersToDisplay[1])} onClick={() => answerClick(HTMLdecode(answersToDisplay[1]))}>{HTMLdecode(answersToDisplay[1])}</button>
        <button className={getButtonStyle(answersToDisplay[2])} onClick={() => answerClick(HTMLdecode(answersToDisplay[2]))}>{HTMLdecode(answersToDisplay[2])}</button>
        <button className={getButtonStyle(answersToDisplay[3])} onClick={() => answerClick(HTMLdecode(answersToDisplay[3]))}>{HTMLdecode(answersToDisplay[3])}</button>
      </div>
      <div name="nav buttons" className='mt-[50px] flex justify-center gap-[900px]'>
        {props.questionIn > 0 && <button name='back' onClick={Back} className='border-2 border-white rounded-[50%] w-[50px] h-[50px] p-2 pl-3 absolute top-[400px] left-[17%]'><svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5H1m0 0 4 4M1 5l4-4"/>
</svg></button>}
        {props.questionIn < 14 && <button name='next' onClick={Next} className='border-2 border-white rounded-[50%] w-[50px] h-[50px] p-2 pl-3 absolute top-[400px] right-[17%]'><svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5h12m0 0L9 1m4 4L9 9"/>
        </svg></button>}
      </div>
      {props.questionIn == 14 && <button className='optbtn  absolute !w-[600px]' onClick={endQuiz}>Finish Quiz</button>}
    </div>
  )
}

export default QuizQuestion