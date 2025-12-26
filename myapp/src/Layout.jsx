
import React from 'react'
import {Outlet} from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'


export default function Layout() {
  return <>
  
  <Navbar/>
  <main className="lg:ml-64 min-h-screen p-6">
        <Outlet />
      </main>
 
  <Footer/>
  </>
}
