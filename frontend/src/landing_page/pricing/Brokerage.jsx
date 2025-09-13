import React from 'react';
function Brokerage() {
    return (
        <div className='container'>
            <div className='row'>
                <div className='col-8'>
                    <a style={{textDecoration:"none"}} href=""><h4 >Brokarage Calculator</h4></a>
                    <ul style={{textAlign:"left",lineHeight:"2.5"}} className='text-muted fs-8'>
                        <li>Equity and Futures - ₹10 per crore + GST of the traded value.</li>
                        <li>Options - ₹50 per crore + GST traded value (premium value).</li>
                        <li>Options - ₹50 per crore + GST traded value (premium value).</li>
                        <li>Delivery & MTF Brokerage: 0.5% per executed order.</li>
                        <li>Intraday Brokerage: 0.05% per executed order.</li>
                        <li>₹9 + GST (Not levied on transfers done via UPI)</li>
                        <li>₹25 per transaction.</li>
                        <li>₹100 per order for futures and options.</li>
                    </ul>
                </div>
                <div className='col-4'>
                <a style={{textDecoration:"none"}} href=""><h4>List of charges</h4></a>

                </div>

            </div>
        </div>
      );
}

export default Brokerage;