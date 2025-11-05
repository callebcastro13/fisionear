import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Exercicios from "./pages/Exercicios";
import Monitoria from "./pages/Monitoria";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/exercicios" element={<Exercicios />} />
            <Route path="/monitoria" element={<Monitoria />} />
            <Route path="*" element={<h2>Selecione uma opção no menu</h2>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
