import React from 'react';
function Hero() {
    return ( 
        <div className='container p-3 mb-5' style={{width:"65%" }}>
            <div className='row text-center p-3' >
                <img src='media/images/homeHero.png' alt='Hero Image' className='p-5' />
                <h1 className='mt-5 ' style={{fontSize:"50px"}}>Invest in everything</h1>
                <p className='fs-4'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button className='p-2 btn btn-primary fs-5 mt-4 mb-3' style={{width:"23%", margin:"0 auto"}}>Sign up for free</button>
            </div>
        </div>
     );
}

export default Hero;