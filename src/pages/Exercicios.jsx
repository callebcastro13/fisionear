import React from "react";
import "./Exercicios.css";

// importe as imagens direto do assets
import pernas from "../assets/pernas.jpeg";
import ombros from "../assets/ombros.jpeg";
import coluna from "../assets/coluna.jpeg";

function Exercicios() {
  const exercicios = [
    {
      id: 1,
      nome: "Mobilidade das Pernas",
      imagem: pernas,
      descricao: "Ajuda na flexibilidade e circulação das pernas.",
    },
    {
      id: 2,
      nome: "Ombros",
      imagem: ombros,
      descricao: "Excelente para aliviar tensão nos ombros.",
    },
    {
      id: 3,
      nome: "Alongamentos de Coluna",
      imagem: coluna,
      descricao: "Fortalece a lombar e melhora a postura.",
    },
  ];

  return (
    <div className="exercicios-container">
      <h1>Exercícios</h1>
      <p><h3>Estes são os seus treinos da semana. Siga as instruções e boa sessão!</h3></p>

      <div className="lista-exercicios">
        {exercicios.map((ex) => (
          <div className="card-exercicio" key={ex.id}>
            <img src={ex.imagem} alt={ex.nome} className="img-exercicio" />
            <h2>{ex.nome}</h2>
            <p>{ex.descricao}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Exercicios;
