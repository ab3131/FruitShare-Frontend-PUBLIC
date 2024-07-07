import logo from './logo.svg';
import Menu from './components/Menu';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/pages/Home';
import Donations from './components/pages/Donations';
import Volunteer from './components/pages/Volunteer';

function App() {
  return (
    <>
    <Router>
      <Menu />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/Donations' element={<Donations />}/>
        <Route path='/Volunteer' element={<Volunteer />}/>
      </Routes>
    </Router>
    </>
  );
}

export default App;
