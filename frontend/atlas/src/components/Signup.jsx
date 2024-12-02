import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../login.css';

import myLogo from '../assets/atlas_logo.png';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [preferredRole, setPreferredRole] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    // Verifica se algum campo está vazio
    if (!email || !password || !fullName || !preferredRole) {
      setError('Por favor, preencha todos os campos.');
      return;
    }


    try {
      const url = import.meta.env.VITE_API_URL;
      const response = await fetch(`${url}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email, // Inclui o email
          password, // Inclui a senha
          fullName, // Inclui o nome completo
          preferredRole, // Corrigindo o nome do campo enviado
        }),
      });

      if (!response.ok) {
        throw new Error('We could not create your account. Please try again.');
      }

      // Se o cadastro for bem-sucedido, redireciona para a página de login
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  // Função para navegar para a página de login
  const goToLogin = () => {
    navigate('/');
  };

  return (
    <div className="signup-container">
      <form onSubmit={handleSignup} className="signup-form">
        <img className="logo" src={myLogo} alt="Logo" />
        <h1 className="title">Signup</h1>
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
        <div className="input-group">
          <label htmlFor="full_name">Full Name</label>
          <input
            type="text"
            id="full_name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>
        <div className="role">
          <label htmlFor="preferred_role">Role</label>
          <select
            id="preferred_role"
            value={preferredRole}
            onChange={(e) => setPreferredRole(e.target.value)} // Atualiza o estado do preferredRole
            required
          >
            <option value="">Select</option>
            <option value="Director">Director</option>
            <option value="Engineer">Engineer</option>
            <option value="Astronaut">Astronaut</option>
          </select>
        </div>
        <button type="submit" className="signup-button">
          Signup
        </button>
        <div className="login-link">
            <button onClick={goToLogin} className="login-button">
            Login
            </button>
        </div>
      </form>

      
    </div>
  );
};

export default Signup;
