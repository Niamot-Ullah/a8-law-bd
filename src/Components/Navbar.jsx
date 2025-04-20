import React from "react";
import logo from '../C002-assets/logo.png'
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="navbar shadow-sm mx-auto px-3 md:px-8 lg:px-28">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost pb-1 lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-40 p-2 shadow"
          >
            <li>
            <NavLink to='/' className={({isActive})=>isActive && 'text-indigo-700  border font-semibold'}>Home</NavLink>
          </li>
          <li>
            <NavLink to='/bookings' className={({isActive})=>isActive && 'text-indigo-700  border font-semibold'}>My-Bookings</NavLink>
          </li>
          <li>
            <NavLink to='/blogs' className={({isActive})=>isActive && 'text-indigo-700  border font-semibold'}>Blogs</NavLink>
          </li>
          <li>
            <NavLink to='j' className={({isActive})=>isActive && 'text-indigo-700  border font-semibold'}>Contact Us</NavLink>
          </li>
          </ul>
        </div>
        <div className="flex text-xl ">
        <img src={logo} className="w-8" alt="img"></img>
        <h1 className="content-center font-bold">Law.BD</h1>

        </div>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink to='/' className={({isActive})=>isActive && 'text-indigo-700  border-b-2 font-semibold'}>Home</NavLink>
          </li>
          <li>
            <NavLink to='/bookings' className={({isActive})=>isActive && 'text-indigo-700  border-b-2 font-semibold'}>My-Bookings</NavLink>
          </li>
          <li>
            <NavLink to='/blogs' className={({isActive})=>isActive && 'text-indigo-700  border-b-2 font-semibold'}>Blogs</NavLink>
          </li>
          <li>
            <NavLink to='j' className={({isActive})=>isActive && 'text-indigo-700  border-b-2 font-semibold'}>Contact Us</NavLink>
          </li>
          
          
        </ul>
      </div>

      <div className="navbar-end">
      <button className="btn btn-success rounded-3xl text-gray-100 w-[130px]">Contact Now</button>
      </div>
    </div>
  );
};

export default Navbar;
