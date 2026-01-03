import React from 'react'
import CardContainer from './CardContainer'

const Box = (props) => {
  return (
    <div className='bg-black  h-screen w-full flex justify-center items-center '>
    <CardContainer data = {props}/>
    </div>
  )
}

export default Box
