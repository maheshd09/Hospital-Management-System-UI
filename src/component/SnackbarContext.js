import React, { createContext, useState, useContext, useCallback } from 'react';
import Snackbar from './Snackbar';

const SnackbarContext = createContext();

export const SnackbarProvider = ({ children }) => {
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarDuration, setSnackbarDuration] = useState(3000);
  const [snackbarType, setSnackbarType] = useState('success');

  const showSnackbar = useCallback((message, type, duration = 3000) => {
    setSnackbarMessage('');
    setTimeout(() => {
      setSnackbarMessage(message);
      setSnackbarType(type);
      setSnackbarDuration(duration);
    }, 0);
  }, []);

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      <Snackbar message={snackbarMessage} type={snackbarType} duration={snackbarDuration} />
    </SnackbarContext.Provider>
  );
};

export const useSnackbar = () => {
  return useContext(SnackbarContext);
};