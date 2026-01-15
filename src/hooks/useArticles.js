import { useSelector, useDispatch } from "react-redux";
import { useCallback } from "react";
import {
  setSelectedArticle,
  setSelectedCategory,
  incrementArticleViews,
  clearSelectedArticle,
  clearSelectedCategory,
  selectAllArticles,
  selectSelectedArticle,
  selectSelectedCategory,
  selectTrendingArticles,
} from "../store/slices/articlesSlice";

export const useArticles = () => {
  const dispatch = useDispatch();

  const articles = useSelector(selectAllArticles);
  const selectedArticle = useSelector(selectSelectedArticle);
  const selectedCategory = useSelector(selectSelectedCategory);
  const trendingArticles = useSelector(selectTrendingArticles);

  const selectArticle = useCallback(
    (article) => {
      dispatch(setSelectedArticle(article));
      dispatch(incrementArticleViews(article.id));
    },
    [dispatch]
  );

  const selectCategory = useCallback(
    (category) => {
      dispatch(setSelectedCategory(category));
    },
    [dispatch]
  );

  const clearArticle = useCallback(() => {
    dispatch(clearSelectedArticle());
  }, [dispatch]);

  const clearCategory = useCallback(() => {
    dispatch(clearSelectedCategory());
  }, [dispatch]);

  const getArticlesByCategory = useCallback(
    (category) => {
      return articles.filter((article) => article.category === category);
    },
    [articles]
  );

  const getArticleById = useCallback(
    (id) => {
      return articles.find((article) => article.id === parseInt(id));
    },
    [articles]
  );

  return {
    articles,
    selectedArticle,
    selectedCategory,
    trendingArticles,
    selectArticle,
    selectCategory,
    clearArticle,
    clearCategory,
    getArticlesByCategory,
    getArticleById,
  };
};
