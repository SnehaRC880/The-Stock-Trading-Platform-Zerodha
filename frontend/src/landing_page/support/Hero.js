import React from 'react';

function Hero() {
    return ( 
      <section className='container-fluid' id="support-hero">
        <div className='p-3' id="supportWrapper">
          <h5 className='mt-4'>Support Portal</h5>
          <a href=""className='mt-4' style={{marginRight:"100px"}}>Track Tickets</a>
        </div>
        <div className='row p-5'>
        <div className='col-md-5 py-3' id="leftSupport"  style={{width:"35%"}}>
          <h2 className='fs-3' style={{fontWeight:"380" ,lineHeight:"1.3"}}>Search for an answer or browse help topics to create a ticket</h2> <br/>
          <input placeholder='Eg. how do I activate F&O, why is my order getting rejected..'></input><br/><br/>
          <a href="">Track account opening</a> &nbsp; &nbsp;
          <a href="">Track segment activation</a> &nbsp; &nbsp;
          <a href="">Intraday</a> &nbsp;&nbsp;
          <a href="">margins</a>&nbsp;&nbsp; <br/>
          <a href="">Kite user manual</a>
        </div>
        <div className='col-md-7 py-3' id="rightSupport" style={{lineHeight:"1.3", width:"40%"}}>
          <h2 className='fs-3' style={{fontWeight:"380"}}>Featured</h2>
          <ol>
          <li><a href="">Current Takeovers and Delisting - January 2024</a></li> <br/>
          <li><a href="">Latest Intraday leverages - MIS & CO</a></li>
          </ol>
        </div>
        </div>
      </section>
     );
}

export default Hero;