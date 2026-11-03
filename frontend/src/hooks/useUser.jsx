import { useState } from 'react';
import { getMeApi } from '../api/user';
import { useAuth } from './useAuth';

export function useUser() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { auth, user } = useAuth();

  const getMe = async (token) => {
    try {
      setLoading(true);
      setError(null);
      const result = await getMeApi(token);
      setLoading(false);
      return result;
    } catch (err) {
      setLoading(false);
      setError(err);
      throw err;
    }
  };

  return {
    loading,
    error,
    user,
    auth,
    getMe,
  };
}

