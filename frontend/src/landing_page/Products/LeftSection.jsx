import React from 'react';
function LeftSection({imageURL,productName,ProductDescription,tryDemo,LearnMore,googlePlay,appStore}) {
    return(
        <div className='container p-5 '>
            <div className='row p-5'>
                <div className='col-6 '>
                    <img className='' src={imageURL} alt="" />
                </div>
                <div className='col-6 p-5 '>
                    <h1>{productName}</h1>
                    <p>{ProductDescription}</p>
                    <div>
                    <a  href={tryDemo}>Try Demo</a>
                    <a style={{marginLeft:"50px"}} href={LearnMore}>Learnmore</a>
                    </div>
                   <div className='mt-3'>
                   <a href={googlePlay}><img src="media\googlePlayBadge.svg" alt="" /></a>
                   <a style={{marginLeft:"50px"}} href={appStore}><img src="media/appstoreBadge.svg" alt="" /></a>
                   </div>
                </div>

            </div>
        </div>
    )
}

export default LeftSection;