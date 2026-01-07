import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-amber-600 flex justify-between p-10 text-xl'>
<h2>Web App</h2>
<div className='flex gap-5'>
    <Link to='/'>Home</Link>
    <Link to='/Shop'>Shop</Link>
    <Link to='/About'>About</Link>
    <Link to='/Contact'>Contact</Link>
</div>


    </div>
  )
}

export default Navbar