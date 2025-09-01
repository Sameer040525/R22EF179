import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import UrlShortener from "./UrlShortener";
import Statistics from "./Statistics";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>URL Shortener App</h1>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ margin: "10px" }}>Shortener</Link>
        <Link to="/stats" style={{ margin: "10px" }}>Statistics</Link>
      </nav>
      <Routes>
        <Route path="/" element={<UrlShortener />} />
        <Route path="/stats" element={<Statistics />} />
      </Routes>
    </div>
  );
}

export default App;
