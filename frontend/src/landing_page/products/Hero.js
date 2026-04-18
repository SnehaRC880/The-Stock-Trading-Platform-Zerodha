import React from 'react';

function Hero() {
    return ( 
       <div className='container mt-3 p-3 mb-5 border-bottom'>
        <div className='row text-center mt-5 mb-5'>
           <h1 style={{fontSize:"35px", fontWeight:"initial"}}>Zerodha Products</h1>
           <h4 className='mt-3 text-muted fs-4'>Sleek, modern, and intuitive trading platforms</h4>
           <h5 className='mt-4 text-muted mb-5'>Check out our <a href="" style={{textDecoration:"none"}}>investment offerings <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a></h5>
        </div>
       </div>
     );
}

export default Hero;