import { createSlice } from "@reduxjs/toolkit";

const loadBookmarksFromStorage = () => {
  try {
    return JSON.parse(localStorage.getItem("bookmarks") || "[]");
  } catch {
    return [];
  }
};

const initialState = {
  bookmarkedArticles: loadBookmarksFromStorage(),
};

const bookmarksSlice = createSlice({
  name: "bookmarks",
  initialState,
  reducers: {
    toggleBookmark: (state, action) => {
      const articleId = action.payload;
      const index = state.bookmarkedArticles.indexOf(articleId);

      if (index > -1) {
        state.bookmarkedArticles.splice(index, 1);
      } else {
        state.bookmarkedArticles.push(articleId);
      }

      localStorage.setItem(
        "bookmarks",
        JSON.stringify(state.bookmarkedArticles)
      );
    },
    clearAllBookmarks: (state) => {
      state.bookmarkedArticles = [];
      localStorage.setItem("bookmarks", JSON.stringify([]));
    },
  },
});

export const { toggleBookmark, clearAllBookmarks } = bookmarksSlice.actions;

// Selectors
export const selectBookmarkedArticles = (state) =>
  state.bookmarks.bookmarkedArticles;
export const selectIsBookmarked = (state, articleId) =>
  state.bookmarks.bookmarkedArticles.includes(articleId);

export default bookmarksSlice.reducer;
