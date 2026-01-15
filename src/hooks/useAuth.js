import { useSelector, useDispatch } from "react-redux";
import { useCallback } from "react";
import {
  signIn,
  signUp,
  logout,
  setAuthModalOpen,
  setAuthTab,
  clearAuthError,
  selectCurrentUser,
  selectIsAuthenticated,
  selectAuthModalOpen,
  selectAuthTab,
  selectAuthError,
} from "../store/slices/authSlice";
import { showToast } from "../store/slices/uiSlice";

export const useAuth = () => {
  const dispatch = useDispatch();

  const currentUser = useSelector(selectCurrentUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const authModalOpen = useSelector(selectAuthModalOpen);
  const authTab = useSelector(selectAuthTab);
  const authError = useSelector(selectAuthError);

  const handleSignIn = useCallback(
    (email, password) => {
      dispatch(signIn({ email, password }));

      // Check if sign in was successful
      setTimeout(() => {
        const error = selectAuthError({ auth: { error: null } });
        if (!error) {
          dispatch(showToast({ message: "Welcome back!", type: "success" }));
        } else {
          dispatch(showToast({ message: error, type: "error" }));
        }
      }, 100);
    },
    [dispatch]
  );

  const handleSignUp = useCallback(
    (name, email, password) => {
      dispatch(signUp({ name, email, password }));

      // Check if sign up was successful
      setTimeout(() => {
        const error = selectAuthError({ auth: { error: null } });
        if (!error) {
          dispatch(
            showToast({
              message: "Account created successfully!",
              type: "success",
            })
          );
        } else {
          dispatch(showToast({ message: error, type: "error" }));
        }
      }, 100);
    },
    [dispatch]
  );

  const handleLogout = useCallback(() => {
    dispatch(logout());
    dispatch(
      showToast({ message: "Logged out successfully", type: "success" })
    );
  }, [dispatch]);

  const openAuthModal = useCallback(() => {
    dispatch(setAuthModalOpen(true));
  }, [dispatch]);

  const closeAuthModal = useCallback(() => {
    dispatch(setAuthModalOpen(false));
    dispatch(clearAuthError());
  }, [dispatch]);

  const switchAuthTab = useCallback(
    (tab) => {
      dispatch(setAuthTab(tab));
      dispatch(clearAuthError());
    },
    [dispatch]
  );

  return {
    currentUser,
    isAuthenticated,
    authModalOpen,
    authTab,
    authError,
    handleSignIn,
    handleSignUp,
    handleLogout,
    openAuthModal,
    closeAuthModal,
    switchAuthTab,
  };
};
