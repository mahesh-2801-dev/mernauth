import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext.jsx'
import { useNavigate } from 'react-router-dom'

function Header() {
const {userData}= useContext(AppContext)
const navigate = useNavigate();

  return (
    <div className='flex flex-col items-center mt-20 px-4 text-center text-gray-800'>

      <img src={assets.header_img} alt="" className='w-36 h-36 rounded-full mb-6'/>

        <h1 className='flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2'>Hey {userData ? userData.name : 'Developer' }! <img className='w-8 aspect-square' src={assets.hand_wave} alt="" /></h1>

        <h2 className='text-3xl sm:text-5xl front-semibold mb-4'>Welcome to our app</h2>

        <p className='mb-8 max-w-md'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Saepe, rem! Ad eaque maiores laborum reiciendis quasi, perferendis quidem?dolore!</p>
       <button 
        className="border border-gray-500 rounded-full px-8 py-2.5 hover:bg-gray-100 transition-all"
        onClick={() => navigate('/roadmap')}
      >
        Get Started
      </button>

    </div>
  )
}

export default Header