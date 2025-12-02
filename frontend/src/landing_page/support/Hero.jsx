import React from "react";
function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-5 mt-3 " id="supportWrapper">
        <p className="fs-4 ">Support Portal</p>
        <a href="">Track Tickets</a>
      </div>
      <div className="row p-5 m-3">
        <div className="col-6 p-5 ">
          <p className="fs-3 ">
            Search for an answer or browse help topics <br /> to create a ticket
          </p>
          <input className="mb-3" placeholder="Eg how do i activate F&O, why is my order getting rejected..." />
          <br />
          <a href="" >Track account opening </a>
          <a href="" className="p-2">Track segment activation</a>
          <a href="" className="p-2">Intraday <br /> margins</a>
          <a href="" className="p-2">Kite user manual</a>
        </div>
        <div className="col-6 p-5">
          <p className="fs-3 ">Featured</p>
          <ol>
            <li>
              <a href="">Current Takeovers and Delisting-January 2024</a>
            </li>
            <li>
              <a href="">Latest Intraday leverages - MIS & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
/* style={{backgroundColor:"",color:"white"}} */
