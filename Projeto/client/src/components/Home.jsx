// src/components/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

// Import das imagens (Vite não suporta require como Webpack)
import img1 from '../assets/imagens/img8.jpg';
import img2 from '../assets/imagens/img4.jpg';
import img3 from '../assets/imagens/img5.jpg';

// Exemplo de destinos hardcoded
const destinos = [
  {
    id: 1,
    titulo: "Funchal",
    descricao: "A capital da Madeira com belas paisagens.",
    path: "img1.jpg",
  },
  {
    id: 2,
    titulo: "Câmara de Lobos",
    descricao: "Uma vila piscatória encantadora.",
    path: "img2.jpg",
  },
  {
    id: 3,
    titulo: "Porto Moniz",
    descricao: "Piscinas naturais incríveis para visitar.",
    path: "img3.jpg",
  },
];

export default class Home extends React.Component {
  render() {
    return (
          <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Bem-vindo ao Projeto</h1>
      <p className="text-lg">Esta é a homepage com Tailwind preto e amarelo!</p>
    </div>

    );
  }
}
