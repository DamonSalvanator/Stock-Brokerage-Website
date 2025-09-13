import React from 'react';
function Team() {
    return ( 
        <div className='container border-top '>
        <div className='row p-5 text-muted ' style={{lineHeight:"190%",fontSize:"1.1em"}}>
            <h1 className='fs-2 text-center mt-5 '>PEOPLE</h1>

        
    
        <div className='col-6 p-3 text-center' >
         <img src="\media\nithinKamath.jpg"style={{width:"50%",borderRadius:"100%"}} alt="" />
         <h5 className='mt-5'>Nithin Kamath</h5>
         <h6>Founder,CEO</h6>
        </div>
        <div className='col-6 p-3' >
        <p> Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

        <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC)..</p>

        <p>Playing basketball is his zen.</p>
        <p>Connect on <a href="">Homepage</a>  / <a href="">TradingQnA</a> / <a href="">Twitter</a></p>
        </div>
     
        </div>
    </div>
     );
}

export default Team;