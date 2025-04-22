import React from 'react';
import { SlCalender } from 'react-icons/sl';
import { useLoaderData } from 'react-router';
import Navbar from '../Components/Navbar';

const Blogs = () => {
    const blogsData = useLoaderData()
    console.log(blogsData);
    return (
        <div className="py-12 w-11/12 md:11/12 lg:w-10/12 mx-auto my-10">
            
            <div className='text-center my-14'>
                <h1 className='text-4xl font-semibold pb-2'>Blogs</h1>
                <p>Let's explore some basic concept that will make you a good developer</p>
            </div>



            <div className='space-y-4'>
            {
                blogsData.map(blog=>
                    <div className=' border-[2px] border-gray-200  p-5 rounded-2xl bg-gray-100'>
                <h1 className='text-lg pb-5 border-b-1 font-bold border-gray-300'>Q : {blog.question}</h1>
                <div className=' border-b-1 border-gray-300 py-5'>
                    <p className='flex flex-col'><span className='font-semibold text-blue-500'>Answer :</span> <span>{blog.answer}</span></p>
                </div>
                <div className=' pt-4 flex gap-1'><SlCalender className='mt-1'/><p> Added at {blog.addedTime}</p></div>
            </div>
                
                )
            }

            

            </div>
        </div>
    );
};

export default Blogs;