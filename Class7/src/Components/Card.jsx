import React from 'react'

const Card = () => {
  return (
    <div 
    className='w-[20vw]  bg-white rounded-xl px-5 py-5  text-center items-center flex flex-col m-2 text-black'>
        <img 
        className='h-24 w-70 object-cover rounded-2xl' 
        src="https://images.unsplash.com/photo-1766366622022-1fe985e79106?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyOHx8fGVufDB8fHx8fA%3D%3D" alt="" />

        <h1 
        className="text-2xl mt-2 font-semibold">
        Sarthak Sharma</h1>

        <h5 
        className=" text-blue-600 font-semibold my-3 text-lg">
            Developer
        </h5>

        <p 
        className='text-xs font-medium leading-tight'>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae, aut.</p>
        <button 
        className=" px-4 py-2 rounded bg-red-600 text-xs cursor-pointer active:scale-95 text-white font-semibold mt-3">
            Remove
        </button>
    </div>
  )
}

export default Card
