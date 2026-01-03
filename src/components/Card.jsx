import React from 'react'
import Searchbar from './Searchbar'
import Middleimg from './Middleimg'
import Details from './Details'

const Card = (props) => {
  return (
    <div id='card' className='h-full w-full px-2 py-2 overflow-auto flex-col border-white border rounded-xl '>
      <div className='flex h-full flex-col justify-between '>
        <Searchbar data = {props}/>
      <Middleimg data = {props}/>
      <Details data = {props}/>
      </div>
    </div>
    
  )
}

export default Card
