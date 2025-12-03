import React from "react";
function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className=" text-center mt-5 ">People</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/images/SidharthSamal.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-3">Sidharth Kumar Samal</h4>
        </div>
        <div className="col-6 p-3">
          <p>
            Sidharth bootstrapped and built this Zerodha Clone project in 2025
            to overcome the challenges he faced while learning full-stack
            development. Today, this project reflects how modern trading
            platforms can be designed with clean UI, optimized performance, and
            real-world features. 
          </p>
          <p>
            
            He is passionate about web development and has
            completed MERN Full Stack, continuously improving his skills in
            JavaScript, React, Node.js, Express, and MongoDB.
          </p>
          <p>
            Playing cricket and exploring new tech ideas is his zen.
          </p>
          <p>
            Connect on 
           <a href="" style={{ textDecoration: "none" }}>
              {" "}
              Github
            </a>/
            <a href="" style={{ textDecoration: "none" }}>
              {" "}
              LinkedIn
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
