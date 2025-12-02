/* import React from 'react';
function Signup() {
    return ( 
        <h1>Signup</h1>
     );
}

export default Signup; */

import React, { useState } from "react";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "zerodha@gmail.com" && password === "Sidharth7697") {
      localStorage.setItem("auth", "true");

      // PERFECT REDIRECT (dashboard project)
      window.location.href = "http://localhost:3001";
    } else {
      alert("Wrong email or password");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center bg-light" style={{ height: "100vh" }}>
      <form
        onSubmit={handleSubmit}
        className="p-4 bg-white shadow rounded"
        style={{ width: "350px" }}
      >
        <h3 className="text-center mb-3">Login</h3>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary w-100">Login</button>

        <small className="text-muted">
          demo email: <b>zerodha@gmail.com</b><br/>
          password: <b>Sidharth7697</b>
        </small>
      </form>
    </div>
  );
};

export default Signup;



