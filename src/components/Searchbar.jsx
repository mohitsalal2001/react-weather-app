import React, { useState } from 'react'
import { Search } from 'lucide-react';
import axios from 'axios';

const Searchbar = ({ setTemperature, setCity, setHumidity, setWind }) => {

  const [input, setinput] = useState('')

  const fetchWeather = async () => {
    if (!input) return

    const geo = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${input}`)

    if (!geo.data.results) return

    const { latitude, longitude, name, country } = geo.data.results[0]

    const weather = await axios.get(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
    )

    setCity(`${name}, ${country}`)
    setTemperature(weather.data.current.temperature_2m + "°C")
    setHumidity(weather.data.current.relative_humidity_2m + "%")
    setWind(weather.data.current.wind_speed_10m + " km/h")



  }

  return (
    <div className='px-4 py-4 '>
      <div className='flex gap-5 items-center'>
        <input onChange={(e)=>{
          setinput(e.target.value)
          
        }} className='bg-gray-300 shadow-lg
  focus:ring-2 focus:ring-blue-400   px-4 py-3 text-l text-gray-500 font-semibold w-full outline-none rounded-full'
          type="text" placeholder='Enter City ' />
        <div className=' rounded-full px-2 py-1 items-center active:text-blue-900 transition-all  active:scale-105 flex text-blue-200 hover:text-white'><button   onClick={fetchWeather}>
           <Search size={40} strokeWidth={3} />
          </button>
        </div>
      </div>

    </div>
  ) 
}

export default Searchbar
