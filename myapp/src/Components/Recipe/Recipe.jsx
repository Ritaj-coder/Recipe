
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'


export default function Recipe() {

   const { id } = useParams() 
  const [meal, setMeal] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => {
        setMeal(data.meals[0])
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [id])

  if (loading) return <p className="text-center mt-10">Loading...</p>
  if (!meal) return <p className="text-center mt-10">Meal not found.</p>

   const ingredients = []

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]
    if (ingredient && ingredient.trim() !== '') {
      ingredients.push({ ingredient, measure })
    }
  }

  return <>
  
  <div className="flex flex-col ">

    <h1 className="text-5xl font-bold font-pacifico my-2 mt-6">{meal.strMeal}</h1>

    <div className="container ">

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">

          <div>
            <img src= {meal.strMealThumb} alt="" className="mx-auto rounded-xl" />

            <div className='mt-8 flex justify-center'>

              <a href={meal.strYoutube}
              target="_blank"
              className="bg-red-600 text-white px-4 py-2 rounded-2xl flex items-center gap-1 mx-1.5" >
              <i className="fa-solid fa-play"></i> Youtube
            </a>
            <a
              href={meal.strSource || '#'}
              target="_blank"
              className="bg-green-500 text-white px-4 py-2 rounded-2xl flex items-center gap-1"
            >
              <i className="fa-brands fa-chrome"></i> Source
            </a>

            </div>
          </div>

          <div>
            <p className='font-bold'>{meal.strInstructions}</p>
          </div>

             <div className="bg-white shadow p-4 rounded-lg">
          <h4 className="font-bold text-3xl text-center mb-2">Ingredients</h4>
          <hr className="border-gray-500 w-40 h-1 mx-auto mb-4" />
          {ingredients.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between text-lg mb-2">
                <p>{item.ingredient}</p>
                <p>{item.measure}</p>
              </div>
              {index < ingredients.length - 1 && (
                <hr className="border-gray-300 mb-2" />
              )}
            </div>
          ))}
        </div>

         </div>
    </div>

  </div>
  
  
  </>
}