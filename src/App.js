import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import StartLearning from "./components/startlearning";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/start-learning" element={<StartLearning />} />
      </Routes>
    </div>
  );
}

export default App;
