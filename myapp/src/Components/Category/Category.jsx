import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const categories = [
  'All', 'Beef', 'Breakfast', 'Chicken', 'Dessert', 'Goat', 'Lamb', 'Miscellaneous', 'Pasta',
  'Pork', 'Seafood', 'Side', 'Starter', 'Vegan', 'Vegetarian',
]

export default function Category() {

  const [meals, setMeals] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=').then(res => res.json()).then(data => {
      setMeals(data.meals || [])
      setLoading(false)
    })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  const filteredMeals =
    selectedCategory === 'All'
      ? meals
      : meals.filter(meal => meal.strCategory === selectedCategory)


  return (

    <div className="flex flex-col mt-7 mx-7">
      <p className="bg-linear-to-r from-orange-500 to-red-700 bg-clip-text text-transparent text-4xl font-bold font-pacifico">
        Learn, Cook, Eat Your Food
      </p>

      <div className="flex flex-wrap gap-4 mb-10 mt-5">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full border text-sm font-medium shadow-sm transition
              ${category === selectedCategory
                ? 'bg-black text-white'
                : 'bg-[#fdfcf7] text-gray-600 hover:bg-gray-100'
              }`}
          >
            {category}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading meals...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3  xl:grid-cols-4 gap-10 mt-10 ">

          {filteredMeals.length === 0 ? (

            <p className="text-gray-500 col-span-4">No meals found.</p>

          ) : (

            filteredMeals.map(meal => (
              <div key={meal.idMeal}
                className="group rounded-[30px] shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition"
              >
                <div className="w-32 h-32 rounded-full overflow-hidden -mt-16 bg-white shadow">
                  <img
                    src={meal.strMealThumb || cat1}
                    alt={meal.strMeal}
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:rotate-180"
                  />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {meal.strMeal}
                </h3>

                <div className="flex gap-3 justify-center items-center text-emerald-600 font-bold">
                  <i className="fa-solid fa-earth-americas"></i>
                  <h4>{meal.strArea}</h4>
                </div>

                <Link
                  to={`/recipe/${meal.idMeal}`}
                  className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-full transition inline-block" >
                  View Recipe
                </Link>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
