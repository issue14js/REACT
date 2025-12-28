import React, { useState } from 'react'
// import Card from './Components/Card'

const App = () => {

  const [userName, setUserName] = useState('')
  const [profileUrl, setProfileUrl] = useState('')
  const [enterRole, setEnterRole] = useState('')
  const [discription, setDiscription] = useState('')

const [allUsertrs, setAllUsertrs] = useState([])


const submithandler = (e) => {
  e.preventDefault()

  setAllUsertrs([
    ...allUsertrs,
    { userName, profileUrl, enterRole, discription }
  ])

  setUserName('')
  setProfileUrl('')
  setEnterRole('')
  setDiscription('')
}

const  deletehandler = (idx)=>{
 const copyUser = [...allUsertrs]
 copyUser.splice(idx,1)
setAllUsertrs(copyUser)
}

  return (
    <div className='h-screen bg-black text-white'>
    <form onSubmit = {(e)=>{
      submithandler(e)
    }}
     className='flex px-2 py-2 flex-wrap p-2 ' >

      <input 
      value={userName} 
      onChange={(e)=>{
        setUserName(e.target.value) 
      }}
      className='border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]' type="text" placeholder='Enter Your Name' />

      <input 
      value={profileUrl}
      onChange={(e)=>{
        setProfileUrl(e.target.value)
      }}
      className='border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]' type="text" placeholder='Enter Profile Url' />

      <input
      value={enterRole}
      onChange={(e)=>{
        setEnterRole(e.target.value)
      }}
       className='border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]' type="text" placeholder='Enter Role' />

      <input
      value={discription}
      onChange={(e)=>{
        setDiscription(e.target.value)
      }}
       className='border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%]' type="text" placeholder='Enter Discription' />

    <button
     className='bg-emerald-500 active:scale-95 cursor-pointer border-2 px-5 py-2 rounded m-2 w-[90%]'>Create User</button>
    </form>
    <div
    className=' px-4 py-10 flex-wrap flex'>
    {allUsertrs.map (function(elem,idx){
      return   <div key={idx}
    className='w-[20vw]  bg-white rounded-xl px-5 py-5  text-center items-center flex flex-col m-2 text-black'>
        <img 
        className='h-24 w-70 object-cover rounded-2xl' 
        src={elem.profileUrl} alt="" />

        <h1 
        className="text-2xl mt-2 font-semibold">
        {elem.userName}
        </h1>

        <h5 
        className=" text-blue-600 font-semibold my-3 text-lg">
            {elem.enterRole}
        </h5>

        <p 
        className='text-xs font-medium leading-tight'>
        {elem.discription}
        </p>
        <button  onClick={()=>{
       deletehandler(idx)
         
        }} 
        className=" px-4 py-2 rounded bg-red-600 text-xs cursor-pointer active:scale-95 text-white font-semibold mt-3">
            Remove
        </button>
    </div>
    })}
    </div>
    </div>
  )
}

export default App
