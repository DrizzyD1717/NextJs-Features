"use client";

import React, { useState } from "react";

const Dashboard = () => {
  const [name, setName] = useState("Dari");

  return (
    <div>
      <h1>Welcome to the Dashboard, {name}</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello, {name}!</p>
    </div>
  );
};

export default Dashboard;
