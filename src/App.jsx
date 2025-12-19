import { useState } from 'react'
import Welcome from './Components/Welcome'
import QuizQuestion from "./Components/QuizQuestion"
import Results from "./Components/Results"
import Selection from './Components/Selection'
import './App.css'


function App() {



  const [showWelcome, setshowWelcome] = useState(true)
  const [showSelection, setShowSelection] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)
  const [indexOfQuestion, setIndexofQuestion] = useState(0);
  const [data, setData] = useState([])
  const [score, setScore] = useState(0)


  const startQuiz = (data) =>{
    setData(data)
    setShowSelection(false)
    setShowQuiz(true)
  }

  const startSelection = () =>{
    setshowWelcome(false)
    setShowSelection(true)
  }

  const finishQuiz = () =>{
    setShowQuiz(false)
    setShowResults(true)
  }

  const restartQuiz = () => {
    setshowWelcome(true)
    setIndexofQuestion(0)
    setShowResults(false)
    setShowSelection(false)

  }

  const getScore = (score) =>{
    setScore(score)
  }

  

  return<div className="flex min-h-screen items-center justify-center frame">
    <div class="bg bg-1"></div>
    <div class="bg bg-2"></div>
    <div class="bg bg-3"></div>
    <div class="bg bg-4"></div>
    <div class="bg bg-5"></div>
    <div class="bg bg-4"></div>
    <div class="bg bg-7"></div>
    <div class="bg bg-8"></div>
    
    {showWelcome && <Welcome show={startSelection}/>}

    {showSelection && <Selection show={startQuiz}/>}

    {showQuiz && <QuizQuestion 
    questionIn={indexOfQuestion} 
    setQuestionIn={setIndexofQuestion} 
    show={finishQuiz} 
    quizData={data} 
    passScore={getScore}
    />}

    {showResults && <Results show={restartQuiz} score={score}/>}
  </div>
}

export default App
