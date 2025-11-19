import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Technology from "./pages/Technology";
import Tokenomics from "./pages/Tokenomics";
import Network from "./pages/Network";
import Mining from "./pages/Mining";
import Developers from "./pages/Developers";
import Roadmap from "./pages/Roadmap";
import Foundation from "./pages/Foundation";
import Community from "./pages/Community";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/technology" element={<Technology />} />
      <Route path="/tokenomics" element={<Tokenomics />} />
      <Route path="/network" element={<Network />} />
      <Route path="/mining" element={<Mining />} />
      <Route path="/developers" element={<Developers />} />
      <Route path="/roadmap" element={<Roadmap />} />
      <Route path="/foundation" element={<Foundation />} />
      <Route path="/community" element={<Community />} />
    </Routes>
  );
};

export default App;
