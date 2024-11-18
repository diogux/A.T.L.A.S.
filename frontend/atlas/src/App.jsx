import Home from './pages/Home';
import Crew from './pages/Crew';
import Communication from './pages/Communication';
import Alerts from './pages/Alerts';
import Reports from './pages/Reports';
import Data from './pages/Data';

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup'; // Importando a página de Signup

function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/Home' element={<Home />} />
          <Route path='/Crew' element={<Crew/>} />
          <Route path='/Alerts' element={<Alerts />} />
          <Route path='/Reports' element={<Reports />} />
          <Route path='/Communication' element={<Communication />} />
          <Route path='/Data' element={<Data />} />
          {/* <Route path='/Testing' element={<Testing />} /> */}
        </Routes>
    </BrowserRouter>
  );
}

export default App;
