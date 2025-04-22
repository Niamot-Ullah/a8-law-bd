import React from 'react';
import { BiMessageAltError } from 'react-icons/bi';

import { Link, useLoaderData, useParams } from 'react-router';
import { addBooking } from './../Utils/index';
import ErrorPage from './ErrorPage';


const LawyerDetails = () => {
    const data = useLoaderData()
    const {id} = useParams()


console.log(typeof parseInt(id));

    const singleLawyer = data.find(lawyer => lawyer.id === parseInt(id))





    
    const {name,image,speciality,license_number,experience,fee,day} = singleLawyer
        // console.log(typeof singleLawyer.id);
        
     

const handleBookings = () =>{
    addBooking(singleLawyer)
}




    return (
        <div className="py-12 w-11/12 md:11/12 lg:w-10/12 mx-auto my-10 space-y-5">

            <div className='text-center bg-gray-200 p-12 rounded-2xl'>
            <h1 className='text-3xl pb-3'>Lawyer’s Profile Details</h1>
            <p className=' text-gray-500'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>
        </div>

            <div className='text-center border-[2px] border-gray-200  p-12 rounded-2xl'>
            <div className="card card-side bg-base-100 shadow-sm">

<figure>
  <img className="max-w-96 max-h-96 rounded-2xl"
    src={image}
    alt="Movie"
  />
</figure>

<div className="card-body ">
  <div className="flex text-[10px] gap-2 ">


      {/* <p className="text-green-700 bg-green-100  p-2 rounded-xl ">Available</p> */}
      <p className="text-blue-700 bg-blue-100 p-2 rounded-xl text-center">{experience}+ Years of Experience</p>
  </div>
  <h2 className="card-title font-bold ">{name}</h2>
  
  <div className='flex flex-col md:flex-row lg:flex-row gap-1'>
  <p className="text-gray-500 ">{speciality}</p>
  <p className="text-[12px] font-semibold">License No : {license_number}</p>
  </div>

  <div className='text-start'>
  <div className='flex flex-col md:flex-row lg:flex-row gap-1 mt-4 text-center'>
    <span className='font-bold text-lg '>Availability :</span> {
        day.map(d=><p className="text-green-700  bg-green-100  p-2 rounded-xl ">{d}</p>)
    }

  </div>
  <div className='mt-4'><span className='text-[12px]'>Consultation Fee :</span> <span className='font-bold'>${fee}</span></div>

  </div>


</div>
</div>
            </div>

            
            <div className='text-center border-[2px] border-gray-200  p-5 rounded-2xl '>
                <h1 className='text-3xl pb-5 border-b-1 border-gray-200'>Book an Appointment</h1>
                <div className='flex justify-between border-b-1 border-gray-200 py-5'>
                    <p className='font-bold'>Availability</p>
                    <p className="text-green-700 bg-green-100 py-1 px-2 rounded-2xl ">Lawyer  Available Today</p>
                </div>
                <div className='pt-10'>
                <div className='bg-amber-50 text-amber-500 rounded-2xl flex p-2 px-4 '><BiMessageAltError size={25} /><p>Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p></div>
                <Link to='/bookings' >
                <button onClick={handleBookings} className='bg-green-600 text-white my-4 p-2 px-3 rounded-3xl md:w-[400px] lg:w-[900px] font-bold cursor-pointer'>Book Appointment Now</button>
                </Link>
                </div>
                
            </div>
        </div>
    );
};

export default LawyerDetails;

