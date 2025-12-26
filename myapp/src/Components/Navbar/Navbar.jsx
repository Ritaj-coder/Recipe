
import React , {useState} from 'react'
import img1 from '../../assets/recipe.png'

export default function Navbar() {

  const [open, setOpen] = useState(false)

  
  return <>
  
   <div className="lg:hidden fixed top-0 left-0 w-full bg-white shadow z-30 flex justify-between items-center px-4 py-3">
        
        <button onClick={() => setOpen(!open)}>
          <i className="fa-solid fa-bars text-2xl"></i>
        </button>
      </div>


      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        ></div>
      )}

  <div className={`
          fixed top-0 left-0 h-screen w-64 bg-white shadow-2xl z-30
          transform transition-transform duration-300
          ${open ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
        `}>

    <div className="w-64 bg-white flex flex-col items-center py-6">

       <img src={img1} alt="recipe image" />

       <nav className='flex flex-col gap-4 w-full px-4'>

        <button className='bg-orange-400 text-white py-1 rounded-2xl text-lg justify-center  hover:cursor-pointer font-bold hover:scale-110'>
          <div className='flex justify-center items-center gap-3'>
            <i class="fa-solid fa-utensils"></i>
            Meals
          </div>
        </button>

         <button className=" border-2 border-black  py-1 rounded-2xl text-lg flex items-center gap-3 justify-center hover:cursor-pointer font-bold hover:scale-110">
            <div className='flex justify-center items-center gap-3'>
            <i class="fa-solid fa-utensils"></i>
             Ingredients
               </div>
          </button>

          <button className=" border-2 border-black  py-1 rounded-2xl text-lg flex items-center gap-3 justify-center hover:cursor-pointer font-bold hover:scale-110">
         <div className='flex justify-center items-center gap-3'>
            <i class="fa-solid fa-utensils"></i>
             Area
              </div>
          </button>

       </nav>
    </div>

  </div>
  
  
  </>
}
