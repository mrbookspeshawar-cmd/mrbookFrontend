import React from 'react'
import { Link } from 'react-router-dom'
// import { useNavigate } from 'react-router-dom'

const MobileNav = ({toggle,setToggle}) => {

  

  return ( toggle && 
    <div onClick={()=>setToggle(!toggle)} className={`flex flex-col z-20 transition-all duration-500 items-center justify-center inset-x-0 shadow-2xl backdrop-blur-2xl shadow-gray-900 mx-auto  absolute rounded-xl w-full top h-72 px-10 md:hidden bg-gray-600 text-gray-400 `}>
        <Link to='/' class="py-2 px-10 rounded-xl hover:bg-[#EC3F25] cursor-pointer" >Home</Link>
        <Link to={'/aboutus'} class="py-2 px-10 rounded-xl hover:bg-[#EC3F25] cursor-pointer" >About</Link>
        <Link to="/ProductPage" class="py-2 px-10 rounded-xl hover:bg-[#EC3F25] cursor-pointer" >Product</Link> 
    </div>
  )
}

export default MobileNav