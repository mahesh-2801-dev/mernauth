import React from 'react'
import Header from '../components/Header.jsx'
import Navbar from '../components/Navbar.jsx'

function Home() {
  return (
    <div className='flex flex-col items-center justify-center'>
         <Navbar/>
       <Header/>
    </div>
  )
}

export default Home
