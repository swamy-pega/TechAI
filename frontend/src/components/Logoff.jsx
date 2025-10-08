import React from 'react'

const Logoff = () => {
  return (
    <div><button onClick={() => navigate(1)} className="flex flex-row cursor-pointer p-2 rounded-br-xs hover:bg-gray-700 transition">
       Logoff<ArrowRight size={20} />
        </button></div>
  )
}

export default Logoff