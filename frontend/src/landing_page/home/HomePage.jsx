import React from 'react';
import Hero from './Hero.jsx';
import Stats from './Stats.jsx';
import Awards from './awards.jsx';
import Pricing from './Pricing.jsx';
import Education from './Education.jsx';
import OpenAccount from '../../../../OpenAccount.jsx';
import Navbar from '../../../../Navbar.jsx';
import Footer from '../../../../Footer.jsx';
const  HomePage =()=> {
    return (
        <>
         <Hero></Hero>
         <Awards></Awards>
         <Stats/>
         <Pricing></Pricing>
         <Education></Education>
         <OpenAccount></OpenAccount>
        </>
    )
}

export default HomePage ;