import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Para redirecionar após login
import '../login.css';

import myLogo from '../assets/atlas_logo.png';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate(); // Hook para navegação

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const url = import.meta.env.VITE_API_URL;
      const response = await fetch(`${url}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Invalid Credencials');
      }

      const data = await response.json();
      localStorage.setItem('token', data.token); // Salva o token JWT no localStorage
      navigate('/home'); // Redireciona para a página principal
    } catch (err) {
      setError(err.message);
    }
  };

  const goToSignup = () => { 
    navigate('/signup');
  }

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-form">
        <img className="logo" src={myLogo} alt="Logo" />
        <h1 className="title">Login</h1>
        {error && <p className="error">{error}</p>}
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="signup-button">
          Login
        </button>
        <div className="login-link">
            <button onClick={goToSignup} className="login-button">
            Signup
            </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
