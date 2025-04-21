import React, { useEffect, useState } from 'react';
import LawyerCard from './LawyerCard';

const LawyerContainer = ({lawyerData}) => {
    const [display,setDisplay] = useState([])
    const [viewAll,setViewAll] = useState(false)


    useEffect(()=>{
        if(viewAll){
            setDisplay(lawyerData)
        }
        else{
            setDisplay(lawyerData.slice(0,6))
        }
    },[lawyerData,viewAll])





    return (
        <div className="py-12 w-11/12 md:11/12 lg:w-10/12 mx-auto">
        <div>

        </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {
                display.map(lawyer=><LawyerCard key={lawyer.id} lawyer={lawyer}></LawyerCard>)
            }
          </div>
            
            <div className='place-self-center'>
            <button onClick={()=>{
                setViewAll(!viewAll)
                viewAll&&window.scroll(0,400)
            }} className="btn btn-success mt-5 items-self-center rounded-3xl px-8 text-white font-bold items-center place-self-center">{!viewAll? 'View More Lawyer': 'View Less Lawyer'}</button>

            </div>
        </div>
    );
};

export default LawyerContainer;