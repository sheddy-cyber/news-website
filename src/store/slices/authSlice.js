import { createSlice } from "@reduxjs/toolkit";

const loadUserFromStorage = () => {
  try {
    const user = localStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

const initialState = {
  currentUser: loadUserFromStorage(),
  users: JSON.parse(localStorage.getItem("users") || "[]"),
  isAuthenticated: !!loadUserFromStorage(),
  authModalOpen: false,
  authTab: "signin",
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signIn: (state, action) => {
      const { email, password } = action.payload;
      const user = state.users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        state.currentUser = user;
        state.isAuthenticated = true;
        state.authModalOpen = false;
        state.error = null;
        localStorage.setItem("currentUser", JSON.stringify(user));
      } else {
        state.error = "Invalid credentials";
      }
    },
    signUp: (state, action) => {
      const { name, email, password } = action.payload;

      if (state.users.find((u) => u.email === email)) {
        state.error = "Email already registered";
        return;
      }

      const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        createdAt: new Date().toISOString(),
      };

      state.users.push(newUser);
      state.currentUser = newUser;
      state.isAuthenticated = true;
      state.authModalOpen = false;
      state.error = null;

      localStorage.setItem("users", JSON.stringify(state.users));
      localStorage.setItem("currentUser", JSON.stringify(newUser));
    },
    logout: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      localStorage.removeItem("currentUser");
    },
    setAuthModalOpen: (state, action) => {
      state.authModalOpen = action.payload;
    },
    setAuthTab: (state, action) => {
      state.authTab = action.payload;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
});

export const {
  signIn,
  signUp,
  logout,
  setAuthModalOpen,
  setAuthTab,
  clearAuthError,
} = authSlice.actions;

// Selectors
export const selectCurrentUser = (state) => state.auth.currentUser;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthModalOpen = (state) => state.auth.authModalOpen;
export const selectAuthTab = (state) => state.auth.authTab;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
