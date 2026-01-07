import React from 'react'
import Card from './Card'

const CardContainer = (props) => {
  return (
    <div className='h-9/10 gap-2  lg:w-4/5 flex-col bg-linear-to-r from-cyan-500 to-blue-500 px-5 py-5 flex justify-center items-center rounded-xl '>
      <Card {...props}/>
    </div>
  )
}

export default CardContainer
