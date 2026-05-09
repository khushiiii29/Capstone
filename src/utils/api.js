import axios from 'axios';

const JSON_BASE = 'http://localhost:3000';
const EXTERNAL_BASE = '';

const jsonClient = axios.create({
  baseURL: JSON_BASE,
  timeout: 5000,
});

const externalClient = axios.create({
  baseURL: EXTERNAL_BASE,
  timeout: 10000,
});

export const api = {
  getPlayers: async ({ page = 1, per_page = 20, search = '' }) => {
    try {
      const response = await jsonClient.get('/players', {
        params: {
          _page: page,
          _limit: per_page,
          q: search || undefined,
        },
      });

      return response.data;
    } catch (error) {
      console.warn('JSON server unavailable, using external API');

      const response = await externalClient.get('/players', {
        params: { page, per_page, search },
      });

      return {
        data: response.data.data,
      };
    }
  },

  getStats: async () => {
    try {
      const response = await jsonClient.get('/stats');
      return response.data;
    } catch {
      return {
        avg_ppg: 25.2,
        avg_rpg: 6.8,
        avg_apg: 5.9,
        total_players: 21,
      };
    }
  },

  getTeams: async () => {
    try {
      const response = await jsonClient.get('/teams');
      return response.data;
    } catch {
      const response = await externalClient.get('/teams');
      return response.data.data;
    }
  },

  getPlayer: async (id) => {
    try {
      const response = await jsonClient.get(`/players/${id}`);
      return response.data;
    } catch {
      const response = await externalClient.get(`/players/${id}`);
      return response.data;
    }
  },
};

export default api;