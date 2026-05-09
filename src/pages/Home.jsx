import React, { useEffect, useState } from 'react';
import './Dashboard.css';
import { Link } from 'react-router-dom';
import { Users, BarChart3, Activity, Trophy } from 'lucide-react';
import api from '../utils/api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const Home = () => {
  const [stats, setStats] = useState({
    avg_runs_game: 0,
    avg_wickets_game: 0,
    total_players: 0
  });
  const [topScorers, setTopScorers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const statsData = await api.getStats();
        setStats(statsData);

        const playersData = await api.getPlayers('');
        // Hardcoded test data for chart demo
        const testTopScorers = [
          { name: 'Virat K.', runs: 8014 },
          { name: 'Rohit S.', runs: 6523 },
          { name: 'KL R.', runs: 4500 },
          { name: 'MS D.', runs: 5082 },
          { name: 'SK Y.', runs: 3200 },
          { name: 'Shubman G.', runs: 2800 },
          { name: 'Rishabh P.', runs: 2900 },
          { name: 'Faf du P.', runs: 3200 },
          { name: 'Ishan K.', runs: 2200 },
          { name: 'Quinton dK.', runs: 2600 }
        ];
        setTopScorers(testTopScorers);

      } catch (error) {
        console.error('Dashboard error:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-indicator" />
Loading IPL analytics...
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
<h1>IPL Player Analytics</h1>
        <p>
Live dashboard powered by {stats.total_players.toLocaleString()} IPL players data
        </p>
        <Link to="/players">Explore Players</Link>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="stat-item">
          <Users />
          <h3>{stats.total_players.toLocaleString()}</h3>
          <p>Players Analyzed</p>
        </div>

        <div className="stat-item runs-stat">
          <BarChart3 />
          <h3>{stats.avg_runs_game ? stats.avg_runs_game.toFixed(1) : 0}</h3>
          <p>Avg Runs / Game</p>
        </div>

        <div className="stat-item wickets-stat">
          <Activity />
          <h3>{stats.avg_wickets_game ? stats.avg_wickets_game.toFixed(1) : 0}</h3>
          <p>Avg Wickets / Game</p>
        </div>
      </section>

      {/* Chart */}
      <section className="chart-section">
        <h2>Top Run Scorers</h2>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={topScorers}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="name" fontSize={14} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="runs" fill="#1DB954" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Links */}
      <section className="quick-links">
        <Link to="/players" className="quick-link">
          <Users />
          <h3>All Players</h3>
          <p>Browse {stats.total_players.toLocaleString()} players</p>
        </Link>

        <Link to="/teams" className="quick-link">
          <Trophy />
          <h3>NBA Teams</h3>
          <p>Team rankings & rosters</p>
        </Link>
      </section>
    </div>
  );
};

export default Home;