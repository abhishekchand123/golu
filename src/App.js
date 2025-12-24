// 
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from './components/Navbar';
import About from './components/About';
import TextForm from './components/TextForm';

function App() {

  const [mode, setMode] = useState('light');

  const toggleMode = () => {
    setMode(mode === 'light' ? 'dark' : 'light');
  };

  return (
    <Router>
      <Navbar
        title="TextUtils"
        aboutText="About"
        mode={mode}
        toggleMode={toggleMode}
      />

      <div className="container my-3">
        <Routes>
          <Route
            exact path="/"
            element={<TextForm heading="Enter text to analyze" mode={mode} />}
          />
          <Route exact path="/about" element={<About />} />
        </Routes>
      </div>

    </Router>
  );
}

export default App;
