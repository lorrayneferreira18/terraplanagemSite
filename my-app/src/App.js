import React, { useState } from 'react';
import './App.css';

function App() {
  const [largura, setLargura] = useState('');
  const [comprimento, setComprimento] = useState('');
  const [altura, setAltura] = useState('');
  const [capacidadeCaminhao, setCapacidadeCaminhao] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularCaminhoes = () => {
    const larg = parseFloat(largura);
    const comp = parseFloat(comprimento);
    const alt = parseFloat(altura);
    const cap = parseFloat(capacidadeCaminhao);

    if (isNaN(larg) || isNaN(comp) || isNaN(alt) || isNaN(cap) || cap <= 0) {
      alert('Por favor, insira valores válidos e positivos.');
      return;
    }

    const volumeTotal = larg * comp * alt;
    const caminhoesNecessarios = Math.ceil(volumeTotal / cap);

    setResultado({
      volume: volumeTotal.toFixed(2),
      caminhoes: caminhoesNecessarios,
    });
  };

  const limparCampos = () => {
    setLargura('');
    setComprimento('');
    setAltura('');
    setCapacidadeCaminhao('');
    setResultado(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Calculadora de Terraplanagem
        </h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Largura (m)</label>
            <input
              type="number"
              value={largura}
              onChange={(e) => setLargura(e.target.value)}
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Ex: 10"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Comprimento (m)</label>
            <input
              type="number"
              value={comprimento}
              onChange={(e) => setComprimento(e.target.value)}
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Ex: 10"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Altura (m)</label>
            <input
              type="number"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Ex: 10"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Capacidade do Caminhão (m³)</label>
            <input
              type="number"
              value={capacidadeCaminhao}
              onChange={(e) => setCapacidadeCaminhao(e.target.value)}
              className="w-full mt-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Ex: 7"
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={calcularCaminhoes}
              className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
            >
              Calcular
            </button>
            <button
              onClick={limparCampos}
              className="flex-1 bg-gray-400 text-white py-3 rounded-lg hover:bg-gray-500 transition"
            >
              Limpar
            </button>
          </div>

          {resultado && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h2 className="text-lg font-semibold text-green-800">Resultado</h2>
              <p className="text-gray-700">Volume total: <strong>{resultado.volume} m³</strong></p>
              <p className="text-gray-700">Caminhões necessários: <strong>{resultado.caminhoes}</strong></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;