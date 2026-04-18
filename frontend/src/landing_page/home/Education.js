import React from 'react';

function Education() {
    return ( 
        <div className='container mt-5'>
          <div className='row'>
            <div className='col-6'>
                <img src="media/education.svg" style={{width:"70%"}}/>
            </div>
            <div className='col-6'>
               <h1 className='mt-5 mb-5 fs-3'>Free and open market education</h1>
               <div className='mb-5 '>
                  <p className='mb-3'>Varsity, the largest online stock market education book in the world <br /> covering everything from the basics to advanced trading.</p>
                  <a href="" style={{textDecoration:"none"}}>Verify  <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
               </div>
               <div className='mb-5'>
                  <p className='mb-3'>TradingQ&A, the most active trading and investment community in <br/>India for all your market related queries.</p>
                  <a href="" style={{textDecoration:"none"}}>TradingQ&A  <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
               </div>
            </div>
          </div>
        </div>
     );
}

export default Education;