import React from 'react'
import StoriyanNav from './storiyanNav'
import Stories from './Stories'

const Storiyan = () => {
  return (
    <div className='w-full h-26 border-b-2 border-gray-300  mt-18'>
       <StoriyanNav/>
       <Stories/>

    </div>
  )
}

export default Storiyan
