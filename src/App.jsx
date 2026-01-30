import React from "react";
import Login from "./Login";
import { useState } from "react";
import Profile from "./Profile";
import { LoginContext } from "./LoginContext";
const App = () => {
  const [showProfile, setShowProfile] = useState(false);
  const [username, setUsername] = useState("");
  return (
    <div className="app">
      <LoginContext.Provider value={{ username, setUsername, setShowProfile }}>
        {showProfile ? <Profile /> : <Login />}
      </LoginContext.Provider>
    </div>
  );
};

export default App;
