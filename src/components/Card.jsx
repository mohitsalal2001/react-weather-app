import React from 'react'
import Searchbar from './Searchbar'
import Middleimg from './Middleimg'
import Details from './Details'

const Card = ({
  temperature,
  humidity,
  city,
  wind,
  setTemperature,
  setCity,
  setHumidity,
  setWind
}) => {

  return (
    <div id='card' className='h-full   backdrop-blur-xl
  bg-white/20
  border border-white/30
  shadow-2xl
  rounded-3xl w-full px-2 py-2 overflow-auto flex-col border-white border rounded-xl '>
      <div className='flex h-full flex-col justify-between '>
        <Searchbar  setTemperature= {setTemperature} setCity = {setCity} setHumidity = {setHumidity} setWind = {setWind} />
        <Middleimg city = {city} temperature = {temperature}/>
        <Details wind = {wind} humidity={humidity} />
      </div>
    </div>

  )
}

export default Card
