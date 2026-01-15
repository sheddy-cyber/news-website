import { createSlice } from "@reduxjs/toolkit";
import { newsData } from "../../data/newsData";

const initialState = {
  articles: newsData.articles,
  selectedArticle: null,
  selectedCategory: null,
  trendingArticles: newsData.articles.filter((a) => a.trending),
  loading: false,
  error: null,
};

const articlesSlice = createSlice({
  name: "articles",
  initialState,
  reducers: {
    setSelectedArticle: (state, action) => {
      state.selectedArticle = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    incrementArticleViews: (state, action) => {
      const article = state.articles.find((a) => a.id === action.payload);
      if (article) {
        article.views = (article.views || 0) + 1;
      }
    },
    clearSelectedArticle: (state) => {
      state.selectedArticle = null;
    },
    clearSelectedCategory: (state) => {
      state.selectedCategory = null;
    },
  },
});

export const {
  setSelectedArticle,
  setSelectedCategory,
  incrementArticleViews,
  clearSelectedArticle,
  clearSelectedCategory,
} = articlesSlice.actions;

// Selectors
export const selectAllArticles = (state) => state.articles.articles;
export const selectSelectedArticle = (state) => state.articles.selectedArticle;
export const selectSelectedCategory = (state) =>
  state.articles.selectedCategory;
export const selectTrendingArticles = (state) =>
  state.articles.trendingArticles;
export const selectArticlesByCategory = (state, category) =>
  state.articles.articles.filter((article) => article.category === category);

export default articlesSlice.reducer;
