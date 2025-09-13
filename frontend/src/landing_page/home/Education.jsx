import React from 'react';
function Education() {
    return ( 
     <div className='container '>
        <div className='row '>
            <div className='col-6'>
                <img src="media\education.svg" style={{width:"90%"}} alt="" />
            </div>
            <div className='col-6 mt-5'>
                <h1 className='mb-3 fs-3'>Free and open market Education</h1>
                <p className='mt-5'>Varsity the largest online stock market Education book in the world covering everything from basics to advanced training</p>
                <a  style={{ textDecoration:"none" }} href="">Varsity <i class="fa-solid fa-arrow-right"></i></a> 

                <p  className='mt-5'>Varsity the largest online stock market Education book in the world covering everything from basics to advanced training</p>
                <a style={{ textDecoration:"none" }} href="">TradingQ&A <i class="fa-solid fa-arrow-right"></i></a>
            </div>

        </div>
     </div>
     );
}

export default Education;