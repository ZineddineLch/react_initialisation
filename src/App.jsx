import React, { useState } from 'react'
import Welcome from './welcome'
import Button from './button'
import Condition from './condition'
import Form from './form'
import Fetching from './fetching'
const App = () => {
  const [Ready, setReady] = useState(true)
  const [NotReady, setNotReady] = useState(false)
 const changingState=()=>{
  return setReady(!Ready);
 }
 const changingState2=()=>{
  return (setNotReady(!NotReady))
 } 
 return(
  <div className=' min-h-screen flex justify-center  items-center bg-gray-100'>
    <div  className='font-bold flex justify-center gap-2
     items-center flex-col text-black '>
     <Welcome/>
     <div className='cursor-pointer' onClick={changingState}>
     <Button name="Iam ready " /> </div>
     {Ready ?
     <>
     <Condition name="let s continue"/>
     
     
     <Form/>
     </>: null} 
     <div className="cursor-pointer" onClick={changingState2}>
     <Button   name="I am not ready" /></div>
     {NotReady ? 
     <Condition name="Please get ready"/> :null}
     </div>
<div> <Fetching/> </div>
  </div>)
}

export default App