import React from "react";
import "./Sidebar.css";
import logo from "../assets/logo.jpeg"; // Caminho da logo

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo-container">
        <img src={logo} alt="FisioNear logo" className="logo-img" />
        <h1 className="logo-text">FisioNear</h1>
      </div>

      <ul className="menu">
        <li>Consultas</li>
        <li>Exercícios</li>
        <li>Monitoria</li>
        <li>Configurações</li>
      </ul>

      <footer className="footer">
        <p>© 2025 FisioNear</p>
      </footer>
    </aside>
  );
}

export default Sidebar;
