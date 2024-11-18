import Home from './pages/Home';
import Crew from './pages/Crew';
import Communication from './pages/Communication';
import Alerts from './pages/Alerts';
import Reports from './pages/Reports';
import Data from './pages/Data';
import Testing from './pages/Testing';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup'; // Importando a página de Signup

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Signup />} />
        <Route path='/login' element={<Login />} /> {/* Nova rota para Signup */}
        <Route path='/home' element={<Home />} />
        <Route path='/crew' element={<Crew />} />
        <Route path='/alerts' element={<Alerts />} />
        <Route path='/reports' element={<Reports />} />
        <Route path='/communication' element={<Communication />} />
        <Route path='/data' element={<Data />} />
        <Route path='/testing' element={<Testing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
