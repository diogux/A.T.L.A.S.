import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../signup.css';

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
      const response = await fetch('http://localhost:8080/auth/signup', {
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
        throw new Error('Erro ao cadastrar usuário');
      }

      // Se o cadastro for bem-sucedido, redireciona para a página de login
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  // Função para navegar para a página de login
  const goToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="signup-container">
      <form onSubmit={handleSignup} className="signup-form">
        <img className="logo" src={myLogo} alt="Logo" />
        <h1 className="title">Cadastro</h1>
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
          <label htmlFor="password">Senha</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="full_name">Nome Completo</label>
          <input
            type="text"
            id="full_name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="preferred_role">Escolha seu Role</label>
          <select
            id="preferred_role"
            value={preferredRole}
            onChange={(e) => setPreferredRole(e.target.value)} // Atualiza o estado do preferredRole
            required
          >
            <option value="">Selecione</option>
            <option value="Director">Director</option>
            <option value="Engineer">Engineer</option>
            <option value="Astronaut">Astronaut</option>
          </select>
        </div>
        <button type="submit" className="signup-button">
          Cadastrar
        </button>
        <div className="login-link">
            <button onClick={goToLogin} className="login-button">
            Faça login
            </button>
        </div>
      </form>

      
    </div>
  );
};

export default Signup;
