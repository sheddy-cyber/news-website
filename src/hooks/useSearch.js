import { useSelector, useDispatch } from "react-redux";
import { useCallback } from "react";
import {
  setSearchQuery,
  performSearch,
  clearSearch,
  clearSearchHistory,
  selectSearchQuery,
  selectSearchResults,
  selectIsSearching,
  selectSearchHistory,
} from "../store/slices/searchSlice";
import { selectAllArticles } from "../store/slices/articlesSlice";
import { showToast } from "../store/slices/uiSlice";

export const useSearch = () => {
  const dispatch = useDispatch();

  const query = useSelector(selectSearchQuery);
  const results = useSelector(selectSearchResults);
  const isSearching = useSelector(selectIsSearching);
  const searchHistory = useSelector(selectSearchHistory);
  const articles = useSelector(selectAllArticles);

  const updateQuery = useCallback(
    (newQuery) => {
      dispatch(setSearchQuery(newQuery));
    },
    [dispatch]
  );

  const handleSearch = useCallback(() => {
    if (!query.trim()) {
      dispatch(
        showToast({
          message: "Please enter a search term",
          type: "error",
        })
      );
      return;
    }

    dispatch(performSearch({ query, articles }));
  }, [query, articles, dispatch]);

  const handleClearSearch = useCallback(() => {
    dispatch(clearSearch());
  }, [dispatch]);

  const handleClearHistory = useCallback(() => {
    dispatch(clearSearchHistory());
    dispatch(
      showToast({
        message: "Search history cleared",
        type: "success",
      })
    );
  }, [dispatch]);

  const searchFromHistory = useCallback(
    (historicalQuery) => {
      dispatch(setSearchQuery(historicalQuery));
      dispatch(performSearch({ query: historicalQuery, articles }));
    },
    [articles, dispatch]
  );

  return {
    query,
    results,
    isSearching,
    searchHistory,
    updateQuery,
    handleSearch,
    handleClearSearch,
    handleClearHistory,
    searchFromHistory,
  };
};
