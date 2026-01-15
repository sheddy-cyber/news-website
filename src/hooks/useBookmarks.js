import { useSelector, useDispatch } from "react-redux";
import { useCallback } from "react";
import {
  toggleBookmark,
  clearAllBookmarks,
  selectBookmarkedArticles,
} from "../store/slices/bookmarksSlice";
import { showToast } from "../store/slices/uiSlice";

export const useBookmarks = () => {
  const dispatch = useDispatch();

  const bookmarkedArticles = useSelector(selectBookmarkedArticles);

  const handleToggleBookmark = useCallback(
    (articleId) => {
      const isCurrentlyBookmarked = bookmarkedArticles.includes(articleId);
      dispatch(toggleBookmark(articleId));

      const message = isCurrentlyBookmarked
        ? "Removed from bookmarks"
        : "Added to bookmarks";

      dispatch(showToast({ message, type: "success" }));
    },
    [bookmarkedArticles, dispatch]
  );

  const isBookmarked = useCallback(
    (articleId) => {
      return bookmarkedArticles.includes(articleId);
    },
    [bookmarkedArticles]
  );

  const clearBookmarks = useCallback(() => {
    dispatch(clearAllBookmarks());
    dispatch(showToast({ message: "All bookmarks cleared", type: "success" }));
  }, [dispatch]);

  const getBookmarkedArticles = useCallback(
    (allArticles) => {
      return allArticles.filter((article) =>
        bookmarkedArticles.includes(article.id)
      );
    },
    [bookmarkedArticles]
  );

  return {
    bookmarkedArticles,
    handleToggleBookmark,
    isBookmarked,
    clearBookmarks,
    getBookmarkedArticles,
  };
};
