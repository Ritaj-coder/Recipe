import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import Category from './Components/Category/Category'
import Recipe from './Components/Recipe/Recipe'

const routes = createBrowserRouter([
  {
    path: '', element: <Layout />,
    children: [
      { index: true, element: <Category /> },
      { path: '/Recipe/:id', element: <Recipe /> },
    ],
  },
]);


function App() {
  
  return (
    <>
       <RouterProvider router = {routes}/>
    </>
  )
}

export default App
