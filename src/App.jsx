import React, { useEffect, useState } from 'react'
import Box from './components/Box'
import axios from 'axios'

const App = () => {

  const [data, setdata] = useState('')

  const getData = async() => {
    const response = await axios.get('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m')
   
  }

  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    if (data) {
      console.log(data)
    }
  }, [data])

  return (
    <div>
      <Box data={data} />
    </div>
    
  )
}

export default App
