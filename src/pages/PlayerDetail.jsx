import React, { useEffect, useState } from 'react';
import './PlayerDetail.css';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api.js';

import { ArrowLeft, TrendingUp, Clock, Users } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const PlayerDetail = () => {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);
  const [seasonStats, setSeasonStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlayer = async () => {
      try {
        setLoading(true);
        const data = await api.getPlayers('');
        const foundPlayer = Array.isArray(data)
          ? data.find(p => p.id.toString() === id.toString())
          : null;

        if (!foundPlayer) {
          setError(`Player not found (id: ${id})`);
          return;
        }

        setPlayer(foundPlayer);

        const seasons = ['2020', '2021', '2022', '2023', '2024'];
        const chartData = seasons.map((season, index) => ({
          season,
          points: 28 + index * 0.5 + Math.random(),
          assists: 7 + index * 0.2 + Math.random(),
        }));

        setSeasonStats(chartData);
      } catch (err) {
        setError('Failed to load player data: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayer();
  }, [id]);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-indicator" />
      </div>
    );
  }

  if (error || !player) {
    return (
      <div className="error-state">
        <h1>Player Not Found</h1>
        <p>
          The player ID <code>{id}</code> doesn't exist
        </p>
        <Link to="/players">Back to Players</Link>
      </div>
    );
  }

  const stats = player.stats || {};

  return (
    <div className="player-detail">
      {/* Back */}
      <Link to="/players" className="back-link">
        <ArrowLeft />
        <span>Back to Players</span>
      </Link>

      <div className="player-layout">
        {/* Player Info */}
        <section className="player-info">
          <h1>
            {player.first_name} {player.last_name}
          </h1>
          <p>
            {player.position} • {player.team?.full_name}
          </p>

          <h3>
            <TrendingUp />
            Season Averages
          </h3>

          <div className="stats-list">
            <div className="stat">
              <div>{stats.runs || 0}</div>
              <span>Runs</span>
            </div>
            <div className="stat">
              <div>{stats.wickets || 0}</div>
              <span>WKTS</span>
            </div>
            <div className="stat">
              <div>{stats.strike_rate || 0}</div>
              <span>SR</span>
            </div>
            <div className="stat">
              <div>{stats.matches || 0}</div>
              <span>Matches</span>
            </div>
          </div>
        </section>

        {/* Charts & Highlights */}
        <section className="player-analytics">
          <div className="chart-section">
            <h3>
              <TrendingUp />
              Career Progression
            </h3>

            <div className="chart-container">
              <ResponsiveContainer>
                <LineChart data={seasonStats}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="season" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="points" />
                  <Line type="monotone" dataKey="assists" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="highlights">
            <div className="highlight">
              <Users />
              <h4>Team Impact</h4>
              <p>Key contributor to championship teams</p>
            </div>

            <div className="highlight">
              <Clock />
              <h4>Veteran Leader</h4>
              <p>15+ seasons of elite performance</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PlayerDetail;