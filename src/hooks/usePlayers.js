import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPlayers, setSearchTerm } from '../store/playersSlice';

export const usePlayers = (searchTerm = '') => {
  const dispatch = useDispatch();
  const { items, status, error, hasMore, currentPage } = useSelector(
    (state) => state.players
  );

  useEffect(() => {
    dispatch(setSearchTerm(searchTerm));
    dispatch(fetchPlayers({ search: searchTerm, page: 1 }));
  }, [searchTerm, dispatch]);

  const loadMore = useCallback(() => {
    if (hasMore && status !== 'loading') {
      dispatch(fetchPlayers({ page: currentPage, search: searchTerm }));
    }
  }, [dispatch, hasMore, status, currentPage, searchTerm]);

  const refetch = useCallback(() => {
    dispatch(fetchPlayers({ page: 1, search: searchTerm }));
  }, [dispatch, searchTerm]);

  return {
    players: items,
    status,
    error,
    hasMore,
    loadMore,
    refetch,
  };
};