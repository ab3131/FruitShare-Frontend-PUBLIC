import 'bootstrap/dist/css/bootstrap.min.css';
import logo from './logo.svg';
import Menu from './components/Menu';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/pages/Home';
import Homeowners from './components/pages/Homeowners';
import Donations from './components/pages/Donations';
import Volunteer from './components/pages/Volunteer';
import PageNotFound from './components/pages/PageNotFound';

function App() {
  return (
    <>
    <Router>
      <Menu />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path = "/Homeowners" element={<Homeowners />}/>
        <Route path='/Donations' element={<Donations />}/>
        <Route path='/Volunteer' element={<Volunteer />}/>
        <Route path='/PageNotFound' element={<PageNotFound />}/>
      </Routes>
    </Router>
    </>
  );
}

export default App;
