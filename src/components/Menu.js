import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Menu.css';
import blankPfp from '../components/images/blank-pfp.png';
import Dropdown from 'react-bootstrap/Dropdown';
import Image from 'react-bootstrap/Image';

import { GoogleLogin, googleLogout } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';

const CustomToggle = React.forwardRef(({ children, onClick }, ref) => (
  <a
    href=""
    ref={ref}
    onClick={(e) => {
      e.preventDefault();
      onClick(e);
    }}
    style={{ border: 'none', background: 'none', padding: 0 }} // Remove any default styling
  >
    {children}
  </a>
));

function Menu() {
  const [user, setUser] = useState({
    name: '',
    profilePicture: blankPfp,
    userId: '',
  });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLoginSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    const userData = {
      name: decoded.name,
      profilePicture: decoded.picture,
      userId: decoded.sub,
    };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser({
      name: '',
      profilePicture: blankPfp,
      userId: '',
    });
    localStorage.removeItem('user');
    googleLogout();
  };

  const renderDropdownMenu = () => {
    if (user.userId) {
      return (
        <>
          <Dropdown.Item>
            <Link className="dropdownLinks" to="/PageNotFound">My profile</Link>
          </Dropdown.Item>
          <Dropdown.Item>
            <Link className="dropdownLinks" to="/Homeowners">Dashboard</Link>
          </Dropdown.Item>
          <Dropdown.Divider />
          <Dropdown.Item onClick={handleLogout}>
            Logout
          </Dropdown.Item>
        </>
      );
    } else {
      return (
        <Dropdown.Item>
          <GoogleLogin
            onSuccess={handleLoginSuccess}
            onError={() => {
              console.log('Login Failed');
            }}
          />
        </Dropdown.Item>
      );
    }
  };

  return (
    <>
      <nav className="menu">
        <div className="menu-container">
          <Link to="/" className="menu-logo">
            Fruitful
          </Link>
          <div className='navmenuContainer'>
            <ul className='nav-menu'>
              <li className='menu-item'>
                <Link to='/' className='menu-links'>
                  Home
                </Link>
              </li>
              <li className='menu-item'>
                <Link to='/Homeowners' className='menu-links'>
                  Homeowners
                </Link>
              </li>
              <li className='menu-item'>
                <Link to='/Donations' className='menu-links'>
                  My Donations
                </Link>
              </li>
              <li className='menu-item'>
                <Link to='/Volunteer' className='menu-links'>
                  Volunteer
                </Link>
              </li>
              <li>
                {/* PFP Dropdown menu */}
                <Dropdown>
                  <Dropdown.Toggle as={CustomToggle} id="dropdown-custom-components">
                    <Image className='menu-links' src={user.profilePicture} alt='PFP' />
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    {renderDropdownMenu()}
                  </Dropdown.Menu>
                </Dropdown>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Menu;
