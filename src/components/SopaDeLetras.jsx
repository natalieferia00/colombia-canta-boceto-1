import React, { useState, useEffect } from 'react';

const VALORES = ['CANTO', 'ARTE', 'DISCIPLINA', 'UNION', 'CULTURA', 'PASION'];
const SIZE = 12;

export default function SopaDeLetras() {
  const [grid, setGrid] = useState([]);
  const [foundWords, setFoundWords] = useState([]);
  const [selectedCells, setSelectedCells] = useState([]);

  // Generar la cuadrícula inicial
  useEffect(() => {
    generateGrid();
  }, []);

  const generateGrid = () => {
    let newGrid = Array(SIZE).fill(null).map(() => Array(SIZE).fill(''));
    
    // Colocar palabras (Lógica simplificada horizontal/vertical)
    VALORES.forEach(word => {
      let placed = false;
      while (!placed) {
        const isHorizontal = Math.random() > 0.5;
        const row = Math.floor(Math.random() * (isHorizontal ? SIZE : SIZE - word.length));
        const col = Math.floor(Math.random() * (isHorizontal ? SIZE - word.length : SIZE));
        
        let canPlace = true;
        for (let i = 0; i < word.length; i++) {
          const r = isHorizontal ? row : row + i;
          const c = isHorizontal ? col + i : col;
          if (newGrid[r][c] !== '' && newGrid[r][c] !== word[i]) {
            canPlace = false;
            break;
          }
        }

        if (canPlace) {
          for (let i = 0; i < word.length; i++) {
            newGrid[isHorizontal ? row : row + i][isHorizontal ? col + i : col] = word[i];
          }
          placed = true;
        }
      }
    });

    // Rellenar espacios vacíos con letras aleatorias
    const alphabet = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (newGrid[r][c] === '') {
          newGrid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
        }
      }
    }
    setGrid(newGrid);
  };

  const handleCellClick = (r, c) => {
    const cellKey = `${r}-${c}`;
    const newSelection = [...selectedCells];
    const index = newSelection.indexOf(cellKey);

    if (index > -1) {
      newSelection.splice(index, 1);
    } else {
      newSelection.push(cellKey);
    }
    setSelectedCells(newSelection);
    checkWords(newSelection);
  };

  const checkWords = (selection) => {
    // Lógica para verificar si las celdas seleccionadas forman una palabra
    // (Esta es una versión simplificada para la demo)
    const currentString = selection.map(key => {
      const [r, c] = key.split('-').map(Number);
      return grid[r][c];
    }).join('');

    VALORES.forEach(word => {
      if (word === currentString && !foundWords.includes(word)) {
        setFoundWords([...foundWords, word]);
        setSelectedCells([]); // Limpiar selección al encontrar
      }
    });
  };

  return (
    <div className="sopa-wrapper">
      <div className="sopa-header">
        <h3>Nuestros Valores</h3>
        <p>Encuentra las palabras que definen nuestro espíritu artístico.</p>
      </div>

      <div className="sopa-container">
        <div className="grid">
          {grid.map((row, r) => (
            row.map((letter, c) => (
              <div 
                key={`${r}-${c}`} 
                className={`cell ${selectedCells.includes(`${r}-${c}`) ? 'selected' : ''}`}
                onClick={() => handleCellClick(r, c)}
              >
                {letter}
              </div>
            ))
          ))}
        </div>

        <div className="word-list">
          {VALORES.map(word => (
            <span key={word} className={`word ${foundWords.includes(word) ? 'found' : ''}`}>
              {word}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        .sopa-wrapper { padding: 40px 0; font-family: 'Poppins', sans-serif; text-align: center; }
        .sopa-header h3 { font-weight: 600; margin-bottom: 10px; }
        .sopa-header p { font-weight: 300; font-size: 0.9rem; color: #666; margin-bottom: 30px; }

        .sopa-container { 
          display: flex; 
          gap: 40px; 
          justify-content: center; 
          align-items: flex-start;
          flex-wrap: wrap;
        }

        .grid { 
          display: grid; 
          grid-template-columns: repeat(${SIZE}, 30px); 
          gap: 5px; 
          background: #f9f9f9; 
          padding: 15px; 
          border-radius: 12px;
        }

        .cell { 
          width: 30px; 
          height: 30px; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          background: #fff; 
          font-size: 0.8rem; 
          font-weight: 500; 
          cursor: pointer; 
          border-radius: 4px;
          transition: 0.2s;
          user-select: none;
        }

        .cell:hover { background: #eee; }
        .cell.selected { background: #000; color: #fff; }

        .word-list { display: flex; flex-direction: column; gap: 10px; text-align: left; }
        .word { 
          font-size: 0.9rem; 
          font-weight: 300; 
          color: #bbb; 
          text-decoration: line-through transparent;
          transition: 0.3s;
        }
        .word.found { 
          color: #000; 
          font-weight: 600; 
          text-decoration: line-through #FFCD00 2px;
        }

        @media (max-width: 600px) {
          .grid { grid-template-columns: repeat(${SIZE}, 22px); }
          .cell { width: 22px; height: 22px; font-size: 0.6rem; }
        }
      `}</style>
    </div>
  );
}