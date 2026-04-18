import React from 'react';

function RightSection({imageUrl, productName, ProductDescription, learnMore}) {
    return ( 
       <div className='container mt-5'>
           <div className='row align-items-center'>
            <div className='col mt-5 offset-1'style={{width:"40%"}}>
                <h1 style={{fontSize:"30px"}}>{productName}</h1>
                <p className='text-muted fs-6 mt-4'>{ProductDescription}</p>
                <div>
                <a href={learnMore} style={{textDecoration:"none"}}>Learn more<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
            </div>
            <div className='col text-center'>
                <img class="img-fluid" src={imageUrl} style={{width:"120%"}}/>
            </div>
         </div>
       </div>
     );
}

export default RightSection;