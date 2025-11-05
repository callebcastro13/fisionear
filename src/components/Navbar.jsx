import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.jpeg"; // logo vey
function Navbar() {
  return (
    <aside className="sidebar">
      <div className="logo-container">
        <img src={logo} alt="Logo FisioNear" className="logo-img" />
        <h1 className="logo-text">FisioNear</h1>
      </div>
      <ul className="menu">
        <li><Link to="/consultas">Consultas</Link></li>
        <li><Link to="/exercicios">Exercícios</Link></li>
        <li><Link to="/monitoria">Monitoria</Link></li>
        <li><Link to="/configuracoes">Configurações</Link></li>
      </ul>
    </aside>
  );
}

export default Navbar;
