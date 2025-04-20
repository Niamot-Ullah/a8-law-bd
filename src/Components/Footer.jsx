import React from "react";
import logo from '../C002-assets/logo-footer.png'
import { Link, NavLink } from "react-router";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer footer-horizontal footer-center bg-black text-base-content text-white rounded p-10 py-20">

    <div className="flex">
        <img src={logo} className="w-8" alt="img"></img>
        <p className="text-2xl font-bold">Law.BD</p>
      </div>

      <nav className="grid grid-flow-col gap-4 ">
      
            <NavLink to='/' className={({isActive})=>isActive && ' bg-gray-400 p-2 rounded-xl font-semibold'}>Home</NavLink>
 
            <NavLink to='/bookings' className={({isActive})=>isActive && ' bg-gray-400 p-2 rounded-xl font-semibold'}>My-Bookings</NavLink>

            <NavLink to='/blogs' className={({isActive})=>isActive && ' bg-gray-400 p-2 rounded-xl font-semibold'}>Blogs</NavLink>

            <NavLink to='j' className={({isActive})=>isActive && ' bg-gray-400 p-2 rounded-xl font-semibold'}>Contact Us</NavLink>
 
      </nav>

      <nav className=" ">
        <div className="grid grid-flow-col gap-4">

        <Link to='https://www.facebook.com/' target="blank">
          <FaFacebook  size={30} className=""/>
        </Link>
        <Link to='https://www.instagram.com/' target="blank1">
        <FaInstagram size={30} />
        </Link>
        <Link to='https://www.linkedin.com/' target="blank2">
        <FaLinkedin  size={30}/>
        </Link>
        <Link to='https://www.github.com/' target="blank3">
        <FaGithub  size={30}/>
        </Link>

        </div>
      </nav>


    </footer>
  );
};

export default Footer;
