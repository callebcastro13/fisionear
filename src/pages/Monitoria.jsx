import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import "./Monitoria.css";

function Monitoria() {
  // Dados do gráfico (exemplo)
  const data = [
    { dia: "Seg", freq: 4, semana: "1" },
    { dia: "Ter", freq: 5, semana: "2" },
    { dia: "Qua", freq: 3, semana: "3" },
    { dia: "Qui", freq: 4, semana: "4" },
    { dia: "Sex", freq: 5, semana: "4" },
  ];

  const semanas = [
    { cor: "#4CAF50", nome: "Semana 1" },
    { cor: "#FF69B4", nome: "Semana 2" },
    { cor: "#2196F3", nome: "Semana 3" },
    { cor: "#9C27B0", nome: "Semana 4" },
  ];

  const historico = [
    "01/11 - Alongamento de Pernas",
    "02/11 - Rotação de Ombros",
    "04/11 - Alongamento de Coluna",
  ];

  return (
    <div className="monitoria-container">
      <h1>Monitoria e Resultados</h1>
      <p>Acompanhe seu progresso semanal e histórico de atividades.</p>

      <div className="grafico-container">
        <ResponsiveContainer width="90%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="dia" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="freq" fill="#4CAF50" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="legendas">
        {semanas.map((s, i) => (
          <div key={i} className="legenda-item">
            <span className="bolinha" style={{ backgroundColor: s.cor }}></span>
            {s.nome}
          </div>
        ))}
      </div>

      <div className="historico-container">
        <h2>Histórico de Atividades</h2>
        <ul>
          {historico.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
        <button className="botao-download">📄 Fazer download do histórico</button>
      </div>
    </div>
  );
}

export default Monitoria;
