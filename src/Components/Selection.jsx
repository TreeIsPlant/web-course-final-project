import React, { useEffect, useState } from 'react'
import Loader from './Loader'

const Selection = (props) => {
  const [cateValue, setCateValue] = useState('')
  const [diffValue, setDiffValue] = useState('')
  const [data, setData] = useState('')
  const [error, setError] = useState('')
  const [finishFetch, setFinishFetch] = useState(false)
  const [showLoader, SetShowLoader] = useState(false)
//Toast
  const handleStart = () =>{
    props.show(data)
  }



   useEffect( () => {
    
    if (!cateValue || !diffValue) return;
    SetShowLoader(true)
    setFinishFetch(false)
    const timeOut = setTimeout(()=>{
    const fetchData = async () => {
      try {
        const response = await fetch(`https://opentdb.com/api.php?amount=15&category=${cateValue}&difficulty=${diffValue}&type=multiple`)
        if(!response.ok) throw new Error("Fetching failed")
        const output = await response.json()
        setData(output)
        setFinishFetch(true)
        SetShowLoader(false)
      }
      catch(err){
        setError(err.message)
      }
    }
    fetchData();
    }, 1000)

    }, [cateValue, diffValue]);

    

  
  return (
    <div className='bg-white w-[500px] h-[550px] flex flex-col text-black p-11 gap-8 rounded-[20px] shadow-md z-10'>
        <h1 className='text-black font-semibold text-[23px] self-center'>Settings</h1>
        <label name="trivia_category">Select Category: </label>
        <select name="trivia_category" className='w-[50%] bg-slate-300 rounded-md p-2' onChange={(e)=>{setCateValue(e.target.value)}}>
        <option value="any">Any Category</option>
        <option value="9">General Knowledge</option>
        <option value="10">Entertainment: Books</option>
        <option value="11">Entertainment: Film</option>
        <option value="14">Entertainment: Television</option>
        <option value="15">Entertainment: Video Games</option>
        <option value="16">Entertainment: Board Games</option>
        <option value="17">Science &amp; Nature</option>
        <option value="18">Science: Computers</option>
        <option value="19">Science: Mathematics</option>
        <option value="20">Mythology</option>
        <option value="21">Sports</option>
        <option value="22">Geography</option>
        <option value="23">History</option>
        <option value="24">Politics</option>
        <option value="25">Art</option>
        <option value="26">Celebrities</option>
        <option value="27">Animals</option>
        <option value="28">Vehicles</option>
        <option value="29">Entertainment: Comics</option>
        <option value="30">Science: Gadgets</option>		
        </select>

        <label name="trivia_difficulty">Select Difficulty: </label>
		    <select name="trivia_difficulty" className='w-[50%] bg-slate-300 rounded-md p-2' onChange={(e)=>{setDiffValue(e.target.value)}}>
			  <option value="any">Any Difficulty</option>
			  <option value="easy">Easy</option>
			  <option value="medium">Medium</option>
			  <option value="hard">Hard</option>
		</select>

    {showLoader && <Loader/>}

    {finishFetch && <button className='mt-[30px] optbtn' onClick={handleStart}>Start Quiz</button>}




    </div>
  )
}

export default Selection