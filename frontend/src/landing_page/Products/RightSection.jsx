import React from 'react';
function RightSection({imageURL,productName,ProductDescription,LearnMore}) {
    return (  
        <div className='container p-5 '>
        <div className='row p-5'>
           
            <div className='col-6 p-5 '>
                <h1>{productName}</h1>
                <p>{ProductDescription}</p>
                <div>
                <a  href={LearnMore}>{LearnMore}</a>
                </div>
             
            </div>
            <div className='col-6 '>
                <img className='' src={imageURL} alt="" />
            </div>

        </div>
    </div>
)
}

export default RightSection;