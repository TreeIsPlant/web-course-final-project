import React from 'react'


const Welcome = (props) => {
  return (
    <div className='w-[400px] h-[400px] bg-white rounded-[20px] flex items-center flex-col p-9 shadow-md z-10'>
      <h1 className='text-black font-semibold text-[23px] mt-10'>Welcome to the final project!</h1>
      <button className='mt-[125px] optbtn' onClick={props.show}>Click here to start</button>
    </div>
  )
}

export default Welcome