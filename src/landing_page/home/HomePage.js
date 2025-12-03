import React from 'react';
import Hero from './Hero';
import Awards from './Awards';
import Stats from './stats';
import Pricing from './Pricing';
import Education from './Education';
import OpenAcount from '../OpenAccount';


function HomePage() {
    return ( 
        <>
        
         <Hero/>
         <Awards/>
         <Stats/>
         <Pricing/>
         <Education/>
         <OpenAcount/>
    
         
        </>
     );
}

export default HomePage;