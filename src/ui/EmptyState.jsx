import React from 'react';
import { Link } from 'react-router';

const EmptyState = () => {
    return (
        <div className='my-30'>
            <div className='text-center mb-5 '>
            <h1 className='text-4xl pb-3'>You Have not Booked any appointment 
             yet</h1>
            <p className='pb-5 text-gray-500'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>
            <Link to='/'>
                <button className='text-white cursor-pointer p-2 bg-blue-800 rounded-lg '>Back an Appointment</button>
            </Link>
        </div>
        </div>
    );
};

export default EmptyState;