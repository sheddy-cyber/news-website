import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentPage: "home",
  mobileMenuOpen: false,
  newsletterModalOpen: false,
  toast: null,
  theme: localStorage.getItem("theme") || "light",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
      state.mobileMenuOpen = false;
    },
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setMobileMenuOpen: (state, action) => {
      state.mobileMenuOpen = action.payload;
    },
    setNewsletterModalOpen: (state, action) => {
      state.newsletterModalOpen = action.payload;
    },
    showToast: (state, action) => {
      state.toast = action.payload;
    },
    hideToast: (state) => {
      state.toast = null;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("theme", state.theme);
    },
  },
});

export const {
  setCurrentPage,
  toggleMobileMenu,
  setMobileMenuOpen,
  setNewsletterModalOpen,
  showToast,
  hideToast,
  toggleTheme,
} = uiSlice.actions;

// Selectors
export const selectCurrentPage = (state) => state.ui.currentPage;
export const selectMobileMenuOpen = (state) => state.ui.mobileMenuOpen;
export const selectNewsletterModalOpen = (state) =>
  state.ui.newsletterModalOpen;
export const selectToast = (state) => state.ui.toast;
export const selectTheme = (state) => state.ui.theme;

export default uiSlice.reducer;
