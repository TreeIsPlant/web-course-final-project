import React from 'react'

function Results(props) {
  return (
    <div className='w-[400px] h-[400px] bg-white text-black p-8 flex flex-col rounded-[20px] z-10'>
      <div className='font-semibold'>You have score....</div>
      <div className='text-center mt-[50px] text-[50px]'>{props.score}/15</div>
      <div className='text-center mt-[45px]'>Well done!</div>
      <button className='self-center mt-[30px] optbtn' onClick={props.show}>Try again</button>
    </div>
  )
}

export default Results