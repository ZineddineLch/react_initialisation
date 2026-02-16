import React from 'react'

function Button(props) {
  return (
    <div className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700'>
      {props.name}
    </div>
  )
}

export default Button