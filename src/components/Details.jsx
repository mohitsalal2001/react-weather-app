import React from 'react'
import { CloudSun } from 'lucide-react'
import { Wind } from 'lucide-react'

const Details = ({ humidity, wind }) => {
    return (
        <div className='flex justify-between gap-2' >
            <div
                className='flex items-center '>
                <div className='text-white'><CloudSun size={35} /></div>
                <div>
                    <h2 className='text-s text-gray-200'>Humidity</h2>
                    <h4 className='text-xs text-gray-200 hover:scale-105 transition duration-300 ease-out'>{humidity}</h4>
                </div>

            </div>
            <div
                className='flex items-center px-2 py-2'>
                <div className='text-white'><Wind  size={35}/></div>
                <div>
                    <h2 className='text-s text-gray-200'>wind</h2>
                    <h4 className='text-xs text-gray-200'> { wind } </h4>
                </div>

            </div>

        </div>

    )
}

export default Details
