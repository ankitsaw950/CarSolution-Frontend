import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex px-10 h-22 items-center justify-between p-5 bg-black z-10 fixed top-0 left-0 w-full'>
        <div className='h-full w-22 '>
            <img className='h-full w-full object-cover scale-160' src="/logo.png" alt="" />
        </div>
      <div className="flex gap-x-8 ">
                <Link to={'/login'} className='px-3 py-1 rounded-md border-[.5px] border-opacity-1' >Login</Link>
                <Link to={'/signup'} className='px-3 py-1 rounded-md border-[.5px] border-opacity-1' >Signup</Link>
            </div>
    </div>
  )
}

export default Navbar
