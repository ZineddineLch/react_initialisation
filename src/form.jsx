import React, { useState } from 'react'

function Form() {
    const [name,setName]=useState("")
    const handlechangin=(e)=>{
        
setName(e.target.value)
console.log(name)
    }
      return (
    <div className='flex items-center justify-center flex-col gap-1'>
        <input type="text" placeholder="Enter your name" className="border border-gray-300 rounded-md p-2 w-full max-w-xs" onChange={handlechangin} value={name}/>

        <p>{name ? `Hello ${name}!` : "Please enter your name"}</p>
    </div>
  )
}

export default Form;