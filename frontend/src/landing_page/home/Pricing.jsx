import React from 'react';
function Pricing() {
    return (
     <div className='container '>
      <div className='row'>
        <div className='col-4'>
          <h1 className='mb-3'>Unbeatable pricing</h1>
          <p>We piosneerd the concept of discount broking and price transparency on india.Flat fees and no hidden chanrges</p>
          <a style={{ textDecoration:"none" }} href="">Try kite demo <i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div className='col-2'></div>
        <div className='col-6'>
          <div className='row text-center'>
            <div className='col border p-4'>
              <h1 className='mb-3'>0</h1>
              <p>Free equality delivary and <br /> mutual funds</p>
               </div>
            <div className='col  border p-4'>
              <h1>20</h1>
              <p className='mb-3'>Free equality delivary and mutual funds</p>
            </div>

          </div>
        </div>

      </div>
     </div>
      );
}

export default Pricing;