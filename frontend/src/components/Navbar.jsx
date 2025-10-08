import React from 'react'
import { useNavigate } from 'react-router-dom'
import {ArrowRight, ArrowLeft, Sidebar} from 'lucide-react'
import techai_logo from '../assets/techai_logo.png'
const Navbar = () => {
  const navigate = useNavigate()

  return (
    <div className=" w-full z-5  flex justify-between items-center h-16 
    bg-gradient-to-r from-blue-500 to-purple-500 backdrop-blur-2xl text-white px-4 py-3 sm:px-20 xl:px-1">
      <img className="w-10 sm:w-12 cursor-pointer" src={techai_logo} alt="techai_logo"  />

      <button onClick={() => navigate(1)} className="flex flex-row cursor-pointer p-2 rounded-br-xs hover:bg-gray-700 transition">
       Logoff<ArrowRight size={20} />
        </button>

   
    </div>
  )
}

export default Navbar