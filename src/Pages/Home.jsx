import React from 'react';
import Hero from '../Components/hero';
import LawyerContainer from './../Components/LawyerContainer';
import ServiceContainer from '../Components/ServiceContainer';
import { useLoaderData } from 'react-router';

const Home = () => {
    const lawyerData = useLoaderData()
    
    return (
        <div>
            <Hero></Hero>
            <LawyerContainer lawyerData={lawyerData}></LawyerContainer>
            <ServiceContainer></ServiceContainer>
        </div>
    );
};

export default Home;