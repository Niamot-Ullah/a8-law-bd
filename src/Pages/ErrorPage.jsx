import React from 'react';
import errorImg from '../C002-assets/error-img.jpg'
import { Link } from 'react-router';
import Navbar from '../Components/Navbar';

const ErrorPage = () => {
    return (
        <div>
            <Navbar></Navbar>
           <div className='text-center grid justify-center '>
            <img src={errorImg} alt='errorImg'></img>
            <h1 className='text-4xl text-red-500 font-bold'>404 - Page Not Found</h1>
            <p>Oops! The page you're looking for doesn't exist</p>
            <Link to='/' className='bg-green-600 mx-auto text-white my-4 p-2 px-7 rounded-3xl font-bold '>Go Back Home</Link>
           </div>
        </div>
    );
};

export default ErrorPage;