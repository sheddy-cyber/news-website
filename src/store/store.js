import { configureStore } from "@reduxjs/toolkit";
import articlesReducer from "./slices/articlesSlice";
import authReducer from "./slices/authSlice";
import uiReducer from "./slices/uiSlice";
import bookmarksReducer from "./slices/bookmarksSlice";
import searchReducer from "./slices/searchSlice";

export const store = configureStore({
  reducer: {
    articles: articlesReducer,
    auth: authReducer,
    ui: uiReducer,
    bookmarks: bookmarksReducer,
    search: searchReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
