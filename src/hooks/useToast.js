import { useSelector, useDispatch } from "react-redux";
import { useCallback, useEffect } from "react";
import { showToast, hideToast, selectToast } from "../store/slices/uiSlice";

export const useToast = () => {
  const dispatch = useDispatch();
  const toast = useSelector(selectToast);

  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        dispatch(hideToast());
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [toast, dispatch]);

  const displayToast = useCallback(
    (message, type = "success") => {
      dispatch(showToast({ message, type }));
    },
    [dispatch]
  );

  const dismissToast = useCallback(() => {
    dispatch(hideToast());
  }, [dispatch]);

  return {
    toast,
    displayToast,
    dismissToast,
  };
};
