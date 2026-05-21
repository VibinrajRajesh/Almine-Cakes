import React from 'react'
import Logo from '/Img/logo.png'
import PersonIcon from '@mui/icons-material/Person'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'

function Navbar() {
  return (
    <nav className='bg-transparent flex items-center justify-between px-20 py-4'>
      
      {/* Logo */}
      <div className='logo'>
        <img src={Logo} alt="Logo" className='w-28' />
      </div>

      {/* Nav Links */}
      <ul className='text-white flex gap-8 text-sm font-poppins uppercase'>
        <li className='cursor-pointer hover:text-yellow-400 transition-all duration-300'>
          Home
        </li>
        <li className='cursor-pointer hover:text-yellow-400 transition-all duration-300'>
          About
        </li>
        <li className='cursor-pointer hover:text-yellow-400 transition-all duration-300'>
          Shop
        </li>
        <li className='cursor-pointer hover:text-yellow-400 transition-all duration-300'>
          Blog
        </li>
        <li className='cursor-pointer hover:text-yellow-400 transition-all duration-300'>
          Contact
        </li>
      </ul>

      {/* Icons */}
      <div className='flex items-center gap-5 text-white'>
        <PersonIcon className='cursor-pointer hover:text-yellow-400 transition-all duration-300' />
        
        <div className='relative cursor-pointer hover:text-yellow-400 transition-all duration-300'>
          <ShoppingCartIcon />
          
          {/* Cart Count */}
          <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full'>
            0
          </span>
        </div>
      </div>

    </nav>
  )
}

export default Navbar