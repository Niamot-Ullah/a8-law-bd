import React from 'react';
import img1 from '../C002-assets/success-doctor.png'
import img2 from '../C002-assets/success-review.png'
import img3 from '../C002-assets/success-patients.png'
import img4 from '../C002-assets/success-staffs.png'
import CountUp from 'react-countup';
const ServiceContainer = () => {
    return (
        <div className="py-12 w-11/12 md:11/12 lg:w-10/12 mx-auto my-15 space-y-5">

            <div className='text-center pb-6'>
                <h1 className='text-3xl pb-3 font-semibold'>We Provide Best Law Services</h1>
                <p>Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience. </p>
            </div>

            <div className='grid justify-between grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-10 '>
            
                <div className='bg-gray-200 rounded-lg py-4 pl-6 space-y-2 '>
                    <img src={img1}></img>
                    <h1 className='text-3xl font-bold '><CountUp end={199} duration={10}></CountUp>+</h1>
                    <p className='text-[12px]'>Total Lawyer</p>
                </div>

                <div className='bg-gray-200 rounded-lg py-4 pl-6 space-y-2 '>
                    <img src={img2}></img>
                    <h1 className='text-3xl font-bold '><CountUp end={467} duration={10}></CountUp>+</h1>
                    <p className='text-[12px]'>Total Reviewers</p>
                </div>

                <div className='bg-gray-200 rounded-lg py-4 pl-6 space-y-2 '>
                    <img src={img3}></img>
                    <h1 className='text-3xl font-bold '><CountUp end={1900} duration={15}></CountUp>+</h1>
                    <p className='text-[12px]'>Cases Initiated</p>
                </div>

                <div className='bg-gray-200 rounded-lg py-4 pl-6 space-y-2 '>
                    <img src={img4}></img>
                    <h1 className='text-3xl font-bold '><CountUp end={300} duration={10}></CountUp>+</h1>
                    <p className='text-[12px]'>Total Stuffs</p>
                </div>

                



                
            </div>
        </div>
    );
};

export default ServiceContainer;