import React from 'react';

function Hero() {
    return ( 
        <div className='container mt-5'>
          <div className='row p-5 mt-5 text-center'>
            <h2>Pricing</h2>
            <h4 className='mt-4 text-muted fs-5'>Free equity investments and flat ₹20 traday and F&O trades</h4>
             </div>
            <div className='row p-5 mt-5 text-center'> 
            <div className='col-4 p-4'>
              <img src="media/pricingEquity.svg" style={{width:"70%"}}/>
              <h1 className='fs-3'>Free equity delivery</h1>
              <p className='text-muted mt-4' style={{fontSize:"18px"}}>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
            </div>
            <div className='col-4 p-4'>
              <img src="media/intradayTrades.svg" style={{width:"70%"}}/>
              <h1 className='fs-3'>Intraday and F&O trades</h1>
              <p className='text-muted mt-4'  style={{fontSize:"18px"}}>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
            </div>
            <div className='col-4 p-4'>
              <img src="media/pricingEquity.svg" style={{width:"70%"}}/>
              <h1 className='fs-3'>Free direct MF</h1>
              <p className='text-muted mt-4'  style={{fontSize:"18px"}}>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
            </div>
           </div>

        </div>
      );
}

export default Hero;