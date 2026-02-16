import React from 'react'
import { useState,useEffect } from 'react'

function Fetching() {

 
const [user,setUser]=useState(null)
 useEffect(()=>{

    const getdata=async()=>{

        const res=await fetch("https://jsonplaceholder.typicode.com/users")
        const data=await res.json()
        setUser(data);
    }
    getdata()
},[])
 
    return (
    <div>
{user?.map((item,index)=>
<p key={index}> {item.name} </p>
    
  )}
  </div>
)}

export default Fetching