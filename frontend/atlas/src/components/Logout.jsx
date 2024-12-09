import { useNavigate } from 'react-router-dom';
import '../atlas.css';

import turnOffIcon from '../assets/turn-off-svgrepo-com.svg';


const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.clear();

    navigate('/');
  };

  return (
    <button className="logout-button" onClick={handleLogout}>
        <img className="logout-icon" src={turnOffIcon} alt="Logout button" />
    </button>
  );
};

export default Logout;
