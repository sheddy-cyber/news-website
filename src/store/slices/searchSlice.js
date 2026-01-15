import { createSlice } from "@reduxjs/toolkit";

const loadSearchHistoryFromStorage = () => {
  try {
    return JSON.parse(localStorage.getItem("searchHistory") || "[]");
  } catch {
    return [];
  }
};

const initialState = {
  query: "",
  results: [],
  isSearching: false,
  searchHistory: loadSearchHistoryFromStorage(),
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.query = action.payload;
    },
    performSearch: (state, action) => {
      const { query, articles } = action.payload;

      if (!query.trim()) return;

      const lowerQuery = query.toLowerCase();
      state.results = articles.filter(
        (article) =>
          article.title.toLowerCase().includes(lowerQuery) ||
          article.excerpt.toLowerCase().includes(lowerQuery) ||
          article.content.toLowerCase().includes(lowerQuery) ||
          article.author.toLowerCase().includes(lowerQuery) ||
          article.category.toLowerCase().includes(lowerQuery)
      );

      state.isSearching = true;
      state.query = query;

      // Add to search history
      const historyEntry = {
        query,
        timestamp: new Date().toISOString(),
      };

      state.searchHistory.unshift(historyEntry);
      state.searchHistory = state.searchHistory.slice(0, 10); // Keep last 10

      localStorage.setItem(
        "searchHistory",
        JSON.stringify(state.searchHistory)
      );
    },
    clearSearch: (state) => {
      state.query = "";
      state.results = [];
      state.isSearching = false;
    },
    clearSearchHistory: (state) => {
      state.searchHistory = [];
      localStorage.setItem("searchHistory", JSON.stringify([]));
    },
  },
});

export const {
  setSearchQuery,
  performSearch,
  clearSearch,
  clearSearchHistory,
} = searchSlice.actions;

// Selectors
export const selectSearchQuery = (state) => state.search.query;
export const selectSearchResults = (state) => state.search.results;
export const selectIsSearching = (state) => state.search.isSearching;
export const selectSearchHistory = (state) => state.search.searchHistory;

export default searchSlice.reducer;
