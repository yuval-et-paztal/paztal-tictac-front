import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Square from './components/Square';

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [winner, setWinner] = useState(null);

  // 1. Fetch the game state from the Backend
  const fetchGame = async () => {
    const response = await axios.get('http://localhost:5000/game');
    setBoard(response.data.board);
    setWinner(response.data.winner);
  };

  useEffect(() => {
    fetchGame();
  }, []);

  // 2. Handle a move
  const handleMove = async (index) => {
    try {
      const response = await axios.post('http://localhost:5000/move', { index });
      setBoard(response.data.board);
      setWinner(response.data.winner);
    } catch (err) {
      console.log("Invalid move!");
    }
  };

  return (
    <div className="App">
      <h1>Tic Tac Toe</h1>
      {winner && <h2>Winner: {winner}</h2>}
      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 60px)' }}>
        {board.map((val, i) => (
          <Square key={i} value={val} onClick={() => handleMove(i)} />
        ))}
      </div>
    </div>
  );
}

export default App;