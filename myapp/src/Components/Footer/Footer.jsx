
import React from 'react'
import img1 from '../../assets/recipe.png'

export default function Footer() {
  return <>
  
  <div className='bg-white  relative shadow p-6 z-50'>

<div className='flex flex-col '>

    <div className='flex justify-between items-center'>
       
       <div className='flex items-center'>
           <img src={img1} alt="" className='w-23' />
          <h5 className='text-2xl font-bold'> Recipe</h5>
       </div>

       <h5 className='text-2xl font-bold text-blue-600'>Route</h5>
    </div>

     <hr className="border-gray-200 w-11/12 h-1 mx-auto mb-4 mt-5" />

     <p className='mt-3 text-center text-gray-600'>© 2025 Nagy Osama™. All Rights Reserved.</p>


  </div>
  </div>
  
  
  </>
}
