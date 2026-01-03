import React from 'react'
import { Search } from 'lucide-react'; 

const Searchbar = () => {
  return (
    <div className='px-4 py-4 '>
      <div className='flex gap-5 items-center'>
        <input className='bg-gray-300 px-4 py-3 text-l font-semibold w-full outline-none rounded-full'
      type="text" placeholder='Search' />
      <div className='bg-gray-300 rounded-full px-4 py-3 text-gray-400'><Search size={22} strokeWidth={3} /></div>
      </div>
      
    </div>
  )
}

export default Searchbar
