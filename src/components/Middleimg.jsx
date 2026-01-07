import React from 'react'

const Middleimg = ({city, temperature }) => {
    return (
        <div className='flex flex-col h-1/3 items-center justify-center'>
            <div className=' h-1/4 flex items-center justify-center animate-pulse'>
                <img className='h-full' src="https://gallery.yopriceville.com/downloadfullsize/send/14008" alt="" />
            </div>
            <div className=' items-center justify-center '>
                <h1 className='text-4xl text-gray-200 font-bold'>{temperature}</h1>
                </div>
                <div className=' items-center justify-center '>
                <h2 className='text-gray-200'>{city}</h2>
                
            </div>

        </div>
    )
}

export default Middleimg
