import React, { useState } from "react";
import logo from "../assets/logo.png";
import {navItems} from "../Constants";
import { Menu,X } from "lucide-react";

const NavBar = () =>{
    const[mobileDrawerOpen,setmobileDrawerOpen] = useState(false)
    const toggleNavBar = () =>{
        setmobileDrawerOpen(!mobileDrawerOpen);
    };
   return(
    <nav className="sticky top-0 py-3 background-blur-lg border-b border-neutral-700/80">
         <div className="container px-4 mx-auto relative lg:text-sm">
            <div className="flex justify-between items-center">
                <div className="flex items-center flex-shrink-0">
                    <img className="h-10 w-10" src={logo} alt="logo" />
                    <span className="text-xl tracking-tight">VirtualR</span>
                </div>
                <ul className="hidden lg:flex ml-14 space-x-12">
                    {navItems.map((items,index) =>(
                        <li key={index}>
                            <a href={items.href}>{items.label}</a>
                        </li>
                    ))}
                </ul> 
                <div className="hidden lg:flex space-x-12 justify-center items-center">
                    <a href="#" className="py-2 px-3 border rounded-md">
                        Sign In
                    </a>
                    <a href="#" className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md">
                        Create an account 
                    </a>
                </div>
                <div className="lg:hidden md:flex flex-col justify-end">
                    <button onClick={toggleNavBar}>
                        {mobileDrawerOpen ? <X/> : <Menu />}
                    </button>
                </div>
            </div>
            {mobileDrawerOpen && ( <div className="fixed z-20 bg-neutral-800 w-full p-12 lg:hidden flex flex-col justify-center items-center right-0">
            <ul >
                    {navItems.map((items,index) =>(
                        <li key={index} className="py-4">
                            <a href={items.href}>{items.label}</a>
                        </li>
                    ))}
                </ul>
                <div className="flex space-x-12">
                    <a href="#" className="py-2 px-3 border rounded-md">
                        Sign In
                    </a>
                    <a href="#" className="bg-gradient-to-r from-orange-500 to-orange-800 rounded-md py-2 px-3">
                        Create an account 
                    </a> 
                </div>
            </div>)}
         </div>
    </nav>
   )
}

export default NavBar