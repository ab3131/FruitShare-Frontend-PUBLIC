import 'bootstrap/dist/css/bootstrap.min.css';
//import logo from './logo.svg';
import Menu from './components/Menu';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import './index.css'
import Home from './components/pages/Home';
import Homeowners from './components/pages/Homeowners';
import Donations from './components/pages/Donations';
import Volunteer from './components/pages/Volunteer';
import PageNotFound from './components/pages/PageNotFound';
import Footer from './components/Footer'
import FAQ from './components/pages/FAQ';
import LoginPage from './components/pages/LoginPage'
import SignUpPage from './components/pages/SignUpPage'
import Feedback from './components/pages/Feedback'
import About from './components/pages/About'
import PrivacyPolicy from './components/pages/PrivacyPolicy';

function App() {
  
  return (
    <>
      <Router>
        <Menu />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path = "/Homeowners" element={<Homeowners />} />
          <Route path='/Donations' element={<Donations />} />
          <Route path='/Volunteer' element={<Volunteer />} />
          <Route path='/PageNotFound' element={<PageNotFound />} />
          <Route path='/FAQ' element={<FAQ />}/>
          <Route path='/LoginPage' element={<LoginPage />} />
          <Route path='/SignUpPage' element={<SignUpPage />} />
          <Route path='/Feedback' element = {<Feedback />} />
          <Route path='/About' element = {<About />} />
          <Route path='PrivacyPolicy' element = {<PrivacyPolicy />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
