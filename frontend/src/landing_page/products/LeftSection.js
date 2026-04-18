import React from 'react';

function LeftSection({imageUrl, productName, ProductDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return ( 
       <div className='container mt-5 p-3'>
         <div className='row align-items-center'>
            <div className='col-md-5 text-center pe-3'>
                <img class="img-fluid" src={imageUrl} style={{width:"140%", height:"auto"}}/>
            </div>
            <div className='col-md-5 ps-3 offset-2 mt-4' style={{width:"40%"}}>
                <h1 style={{fontSize:"30px"}}>{productName}</h1>
                <p className='text-muted fs-6 mt-4'>{ProductDescription}</p>
                <div>
                <a href={tryDemo} style={{textDecoration:"none"}}>Try Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                <a href={learnMore} style={{marginLeft:"50px", textDecoration:"none"}}>Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
                <div className='mt-4 mb-5'>
                <a href={googlePlay}><img src="media/googlePlayBadge.svg"/></a>
                <a href={appStore} style={{marginLeft:"50px"}}><img src="media/appstoreBadge (1).svg"/></a>
                </div>
            </div>
         </div>
       </div>
     );
}

export default LeftSection;