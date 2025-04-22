import React from 'react';
import { Link, useParams } from 'react-router';


const DetailsErrorPage = () => {
    const params = useParams()
    console.log(params);
    return (
        <div className='text-center my-30'>

            <h1 className='text-4xl pb-3'>No Lawyer Found!!</h1>
            <p className='text-gray-400'>No lawyer found with this License No- <span className='font-bold text-gray-900'>{params.id}</span></p>
       

            <Link to='/'>
            <button className="btn btn-success rounded-3xl text-gray-100 px-7 mt-5">View All Lawyers</button>
            </Link>
        </div>
    );
};

export default DetailsErrorPage;