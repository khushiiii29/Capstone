import React, { useState, useEffect } from 'react';
import PlayerCard from '../components/PlayerCard';
import './Players-fixed.css';

const PlayersFixed = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/players')
      .then(res => res.json())
      .then(data => {
        console.log('Direct fetch:', data);
        setPlayers(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Direct fetch failed:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-indicator" />
        <p>Loading players...</p>
      </div>
    );
  }

  return (
    <div className="players-fixed-container">
      <header className="players-fixed-header">
        <h1>Players ({players.length})</h1>
      </header>
      <div className="players-grid">
        {players.map(player => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
};

export default PlayersFixed;

