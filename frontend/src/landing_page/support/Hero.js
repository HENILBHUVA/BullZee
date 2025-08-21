import React from "react";
function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div  style={{width:"90%"}}>
      <div className=" p-5 " id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="">Track Tickets</a>
      </div>
      <div className="row p-3 mx-5">
        <div className="col-6 pb-5 ">
          <h1 className="fs-4">Search for an answer or browse help topics to create a ticket</h1>
          <input placeholder="Eg: how do i activate F&O, why is my order getting rejected ..." />
           <br/><a href="">Track account opening</a>
           <a href="">Track segment activation </a>
           <a href="">Intraday margins</a><br/>
           <a href="">Kite user manual</a>
        </div>
        <div className="col-6 ">
          {/* <h1 className="fs-3">Featured</h1> */}
        </div>
      </div>
      </div>
    </section>
  );
}

export default Hero;
