import { createContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
  console.log('REACT_APP_BACKEND_URL:', process.env.REACT_APP_BACKEND_URL);
  console.log('backendUrl:', backendUrl);

  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(null);

  const getUserData = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/auth/data', { withCredentials: true });
      console.log('getUserData response:', data);
      if (data.success) {
        setUserData(data.userData);
        return true;
      } else {
        toast.error(data.message);
        return false;
      }
    } catch (error) {
      console.error('getUserData error:', error.response?.status, error.response?.data, error.message);
      // Don't show error toast on initial load
      return false;
    }
  };

  const checkAuthStatus = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/auth/is-auth', { withCredentials: true });
      if (data.success) {
        setIsLoggedin(true);
        const userDataFetched = await getUserData();
        if (!userDataFetched) {
          setIsLoggedin(false);
        }
      }
    } catch (error) {
      console.log('Not authenticated');
      setIsLoggedin(false);
      setUserData(null);
    }
  };

  // Check authentication status on app load
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const value = {
    backendUrl,
    isLoggedin,
    setIsLoggedin,
    userData,
    setUserData,
    getUserData
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};