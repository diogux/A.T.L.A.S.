import axios from 'axios';

export const checkAuth = async () => {
  const token = localStorage.getItem('token');

  if (!token) {
    return false;
  }

  try {
    const response = await axios.get('/api/v1/users/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 200) {
      return true;
    }
  } catch (error) {
    if (error.response && error.response.status === 401) {
      console.error("Non-authenticated user or unvalid token");
    } else {
      console.error("Error validating token: ", error.message);
    }
  }

  return false;
};
