import React from 'react';

function Universe() {
    return ( 
        <div className='container mt-5 center'>
          <div className='row text-center'>
              <h3>The Zerodha Universe</h3>
              <p className='mt-3'>Extend your trading and investment experience even further with our partner platforms</p>
          </div>
            <div className='row mt-5 gy-5'>
            <div className='col-md-4'>
                <img src="media/zerodhaFundhouse.png" className='img-fluid' style={{width:"50%"}}/>
                <p className='text-small text-muted mt-3 text-center' style={{fontSize:"13px"}}>Our asset management venture that is creating simple and transparent index funds to help you save for your goals.</p>
            </div>
            <div className='col-md-4'>
                <img src="media/sensibullLogo.svg" className='img-fluid' style={{width:"50%"}}/>
                <p className='text-small text-muted mt-3 text-center'>Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.</p>
            </div>
            <div className='col-md-4'>
                <img src="media/goldenpiLogo.png" className='img-fluid' style={{width:"50%"}}/>
                <p className='text-small text-muted mt-3'>Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.</p>
             </div>
             {/* <div className='row mt-5'>    */}
             <div className='col-md-4 p-5'>
                <img src="media/streakLogo.png" className='img-fluid' style={{width:"40%"}}/>
                <p className='text-small text-muted mt-3'>Systematic trading platform that allows you to create and backtest strategies without coding..</p>
            </div>
            <div className='col-md-4 p-5'>
                <img src="media/smallcaseLogo.png" className='img-fluid' style={{width:"50%"}}/>
                <p className='text-small text-muted mt-3'>Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.</p>
            </div>
            <div className='col-md-4 p-5'>
                <img src="media/dittoLogo.png" className='img-fluid' style={{width:"30%"}}/>
                <p className='text-small text-muted mt-3'>Personalized advice on life and health insurance.No spam no mis-selling.Sign up for free</p>    
            </div>
              <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"20%", margin:"0 auto"}}>Signup for free</button>
          </div>
          </div>
        //   </div>
     );
}

export default Universe;