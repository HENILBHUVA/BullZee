import React from 'react';
function Awards() {
    return (
        <div className='container'>
            <div className='row'>
                <div className='col-6'>
                    <img src='media/images/largestBroker.svg' />
                </div>
                <div className='col-6 p-5'>
                    <h1>Largest stock broker in India</h1>
                    <p className=''>2+ million Bullzee clients contribute to over 15% of all retail order volumes in india daily by trading and investing in:</p>
                    <div className='row'>
                        <div className='col-6 pt-5'>
                            <ul>
                                <li>
                                    <p>Future and Options</p>
                                </li>
                                <li>
                                    <p>Comodity Derivatives</p>
                                </li>
                                <li>
                                    <p>Currency Derivatives</p>
                                </li>
                            </ul>
                        </div>

                        <div className='col-6 pt-5'>
                            <ul>
                                <li>
                                    <p>Stocks and IPOs</p>
                                </li>
                                <li>
                                    <p>Direct Mutual Funds</p>
                                </li>
                                <li>
                                    <p>Bonds and Govt. Securities</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <img src='media/images/pressLogos.png'style={{width:"90%"}}/>
                </div>
            </div>
        </div>
    );
}

export default Awards;