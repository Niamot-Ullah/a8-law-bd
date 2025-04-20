import React from 'react';
import banner from '../C002-assets/banner-img-1.png'


const Hero = () => {
    return (
        <div className="bg-cover bg-center  place-items-center  h-150 w-11/12 md:11/12 lg:w-10/12 mx-auto rounded-4xl text-center content-center" style={{ backgroundImage: `url(${banner})` }}
      >
            <h1 className='text-white text-5xl font-semibold '>It avoids subjective claims or <br></br> exaggeration that might raise red <br></br> flags legally</h1>
            <p className='text-gray-300 mt-7'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br></br> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
        </div>
    );
};

export default Hero;