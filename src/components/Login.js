import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import blankPfp from '../components/images/blank-pfp.png';
import Dropdown from 'react-bootstrap/Dropdown';
import Image from 'react-bootstrap/Image';

import { GoogleLogin, googleLogout } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode'; // Corrected import

const CustomToggle = React.forwardRef(({ children, onClick }, ref) => (
  <a
    href="#"
    ref={ref}
    onClick={(e) => {
      e.preventDefault();
      onClick(e);
    }}
    style={{ border: 'none', background: 'none', padding: 0 }}
  >
    {children}
  </a>
));

function Login() {
  const [user, setUser] = useState({
    name: '',
  });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLogout = () => {
    setUser({
      name: '',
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
        <>
            <Dropdown.Item>
                {/* login popup */}
                <Link className="dropdownLinks" to='/LoginPage'>
                    Login
                </Link>
            </Dropdown.Item>
            <Dropdown.Item>
                {/* login popup */}
                <Link className="dropdownLinks" to='/SignUpPage'>
                    Sign Up
                </Link> 
            </Dropdown.Item>
        </>
      );
    }
  };

  return (
    <Dropdown>
      <Dropdown.Toggle as={CustomToggle} id="dropdown-custom-components">
        <Image className='menu-links' src={blankPfp} alt='PFP' />
      </Dropdown.Toggle>

      <Dropdown.Menu>
        {renderDropdownMenu()}
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default Login;
