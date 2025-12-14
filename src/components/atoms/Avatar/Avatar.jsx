import React from 'react'

function Avatar({image}) {
  return (
    <div className='w-[30px] h-[30px] rounded-full overflow-hidden cursor-pointer'>
        <img src={image} alt="avatar" className='w-full h-full object-cover' />
    </div>
  )
}

export default Avatar