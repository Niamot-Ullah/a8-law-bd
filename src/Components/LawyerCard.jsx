import React from "react";
import { Link } from "react-router";

const LawyerCard = ({lawyer}) => {
    const {name,image,speciality,license_number,experience,id} = lawyer
  return (
    <div className="card card-side bg-base-100 shadow-sm">

      <figure>
        <img className="w-62 h-62"
          src={image}
          alt="Movie"
        />
      </figure>

      <div className="card-body ">
        <div className="flex text-[10px] gap-2 ">
            <p className="text-green-700 bg-green-100 pt-3 px-2 rounded-xl ">Available</p>
            <p className="text-blue-700 bg-blue-100 p-1 rounded-xl text-center">{experience}+ Years of Experience</p>
        </div>
        <h2 className="card-title font-bold ">{name}</h2>
        <p className="text-gray-500 ">{speciality}</p>
        <p className="text-[12px] font-semibold">License No : {license_number}</p>

        <div className="card-actions justify-end">
          <Link to={`/lawyer-details/${id}`} className="btn btn-primary" >View Details</Link>
        </div>
      </div>
    </div>
  );
};

export default LawyerCard;
