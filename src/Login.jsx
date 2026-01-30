import React, { useState, useContext } from "react";
import { LoginContext } from "./LoginContext";

const Login = () => {
  const { setUsername, setShowProfile } = useContext(LoginContext);

  return (
    <div className="input">
      
        <input className="username"
          type="text"
          placeholder="Username..."
          onChange={(event) => {
            setUsername(event.target.value);
          }}
        />
        <input className="username" type="text" placeholder="Password..." />
      

      <button className="login"
        onClick={() => {
          setShowProfile(true);
        }}
      >
        LOGIN
      </button>
    </div>
  );
};

export default Login;
