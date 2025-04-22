import React from 'react';

const Spinner = () => {
    return (
        <div className='text-center'>
            <span className="loading loading-dots loading-xl"></span>
            <p>Loading! Please wait ..</p>
        </div>
    );
};

export default Spinner;