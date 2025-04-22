import React, { useEffect, useState } from 'react';
import { getBookings, removeBooking } from '../Utils';
import { Link } from 'react-router';
import EmptyState from '../ui/EmptyState';
import Rechart from '../Components/rechart';

const Bookings = () => {
    const [display,setDisplay] = useState([])
    useEffect(()=>{
        const savedData = getBookings()
        setDisplay(savedData)
    },[])

    const handleRemove = id =>{
        removeBooking(id)
        setDisplay(getBookings())
    }

    if(display.length<1) return <EmptyState></EmptyState>
    return (
        <div className="py-12 w-11/12 md:11/12 lg:w-10/12 mx-auto my-10">
        
            <Rechart display={display}>


            </Rechart>




        <div className='text-center'>
            <h1 className='text-4xl pb-3'>My Today Appointments</h1>
            <p className='pb-10 text-gray-500'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>
        </div>




          <div className="grid  gap-10">
            {
                display.map(lawyer=> <div key={lawyer.id} >
                    <div className='border-[2px] border-gray-200  p-5 rounded-2xl '>
                        <div className='flex pb-5 justify-between border-b-1 border-gray-200 '>
                            <div>
                            <h1 className='font-bold'>{lawyer.name}</h1>
                            <p>{lawyer.speciality}</p>
                            </div>
                            <div className='content-center'>
                                Appointment Fee : <span className='font-bold'>${lawyer.fee}</span> 
                            </div>
                        </div>

                        <div onClick={()=>handleRemove(lawyer.id)} className='text-center grid justify-self-center text-red-500 my-4 p-2 px-3 rounded-3xl md:w-[400px] lg:w-[900px] border font-semibold cursor-pointer'>
                            <Link><button className='cursor-pointer' >Cancel Appointment</button></Link>
                        </div>
                    </div>
                </div>)
            }
          </div>
            
        </div>
    );
};

export default Bookings;