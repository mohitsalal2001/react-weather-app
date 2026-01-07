import Box from './components/Box'
import { useState } from 'react'
import axios from "axios";

const App = () => {

  const [temperature, setTemperature] = useState('--')
  const [city, setCity] = useState('')
  const [humidity, setHumidity] = useState('--')
  const [wind, setWind] = useState('--')
  




  return (
    <div> 
      <Box  temperature = {temperature}
             city = {city} 
             humidity = {humidity}
             wind= {wind}
             setTemperature = {setTemperature}
             setCity = {setCity}
             setHumidity = {setHumidity} 
             setWind = {setWind}/>
    </div> 
    
  )
}

export default App
