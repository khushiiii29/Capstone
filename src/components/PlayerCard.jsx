import React from 'react';
import './PlayerCard.css';

import { ExternalLink, MapPin } from 'lucide-react';

const PlayerCard = React.memo(({ player }) => {
  const stats = player.stats || {
    runs: 0,
    wickets: 0,
    strike_rate: 0,
  };

  const initials = `${player.first_name.charAt(0)}${player.last_name.charAt(0)}`.toUpperCase();

  return (
    <div className="player-card">
      <div className="player-header">
        <div className="player-identity">
          <div className="player-avatar">
            <span>{initials}</span>
          </div>

          <div className="player-info">
            <h3>
              {player.first_name} {player.last_name}
            </h3>

            <p>
              <MapPin />
              <span>{player.team?.full_name || 'Free Agent'}</span>
            </p>
          </div>
        </div>
      </div>

  <div className="player-stats">
    <div className="stat runs-stat">
      <div>{stats.runs ? stats.runs.toLocaleString() : 0}</div>
      <div>Runs</div>
    </div>
    <div className="stat wickets-stat">
      <div>{stats.wickets ? stats.wickets.toFixed(0) : 0}</div>
      <div>WKTS</div>
    </div>
    <div className="stat sr-stat">
      <div>{stats.strike_rate ? stats.strike_rate.toFixed(1) : 0}%</div>
      <div>SR</div>
    </div>
  </div>

      <div className="player-footer">
        <span>{player.position}</span>
        <ExternalLink />
      </div>
    </div>
  );
});

PlayerCard.displayName = 'PlayerCard';

export default PlayerCard;