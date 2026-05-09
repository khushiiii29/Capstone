import React, { useState, useEffect, useCallback } from 'react';
import './Players.css';
import { useSelector, useDispatch } from 'react-redux';
  import PlayerCard from '../components/PlayerCard';
  import { Search } from 'lucide-react';
  import api from '../utils/api';
  import { setSearchTerm } from '../store/playersSlice';

  const Players = () => {
    const [players, setPlayers] = useState([]);
    const [filteredPlayers, setFilteredPlayers] = useState([]);
    const [searchTerm, setLocalSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const dispatch = useDispatch();

    const debouncedSearch = useCallback((term) => {
      const timeoutId = setTimeout(() => {
        setLocalSearchTerm(term);
        dispatch(setSearchTerm(term));
      }, 400);
      return () => clearTimeout(timeoutId);
    }, [dispatch]);

    const handleSearch = (e) => {
      const term = e.target.value.toLowerCase();
      debouncedSearch(term);
    };

    const applySearchFilter = useCallback((playerList, term) => {
      if (!term) return playerList;
      return playerList.filter(player =>
        player.first_name.toLowerCase().includes(term) ||
        player.last_name.toLowerCase().includes(term) ||
        player.team.full_name.toLowerCase().includes(term)
      );
    }, []);

    useEffect(() => {
      const loadPlayers = async () => {
        try {
setLoading(true);
          setError(null);
          const response = await api.getPlayers({ page: 1, per_page: 100 });
        console.log('Raw API response:', response);
        console.log('response.data:', response.data);
        const jsonResponse = response.data;
        console.log('jsonResponse:', jsonResponse);
        const playersData = jsonResponse.players || jsonResponse;
        console.log('playersData:', playersData);
        setPlayers(Array.isArray(playersData) ? playersData : []);
        console.log('Players array length:', Array.isArray(playersData) ? playersData.length : 'not array');
        } catch (err) {
          setError('Failed to load players from JSON data');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };

      loadPlayers();
    }, [searchTerm]);

    useEffect(() => {
      const filtered = applySearchFilter(players, searchTerm);
      setFilteredPlayers(filtered);
    }, [players, searchTerm, applySearchFilter]);

    if (loading) {
      return (
        <div className="flex justify-center items-center min-h-[60vh] flex-col">
          <div className="w-12 h-12 border-4 border-slate-200 border-t-blue-500 rounded-full animate-spin mb-6" />
          <p className="text-slate-600 dark:text-slate-400 text-lg">Loading players from JSON...</p>
        </div>
      );
    }

    return (
      <div className="page-container">
        {/* Header & Search */}
<div className="header-section">
          <div className="flex justify-between items-center w-full">
            <h1 className="heading-1">
              NBA Players ({filteredPlayers.length})
            </h1>
            <div className="input-search">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search players..."
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
          </div>
          {searchTerm && (
<p className="search-results">
              Found {filteredPlayers.length} results for "{searchTerm}"
            </p>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="error-card">
            <h3 className="font-bold mb-2 text-lg">Data Error</h3>
            <p>{error}</p>
            <button className="btn-primary" onClick={() => window.location.reload()}>
              🔄 Reload
            </button>
          </div>
        )}

        {/* Grid */}
        <div className="grid-cards">
          {filteredPlayers.length > 0 ? (
            filteredPlayers.map((player) => (
              <PlayerCard key={player.id} player={player} />
            ))
          ) : (
            <div className="empty-state">
              <Search className="empty-icon" />
              <h3 className="text-2xl font-bold mb-2">
                No players found
              </h3>
              <p>Search LeBron, Curry or teams</p>
            </div>
          )}
        </div>

        {filteredPlayers.length > 0 && !loading && (
<div className="results-footer">
            <p>
              Showing {filteredPlayers.length} players
            </p>
          </div>
        )}
      </div>
    );
  };

  export default Players;

