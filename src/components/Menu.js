import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import './Menu.css'
import blankPfp from '../components/images/blank-pfp.png'
import Dropdown from 'react-bootstrap/Dropdown';
import Image from 'react-bootstrap/Image';

import { GoogleLogin } from '@react-oauth/google';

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
  const [click, setClick] = useState(false);
  const handleClick = () => setClick(!click)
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
                                My{' '}Donations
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
                            <Dropdown.Toggle variation='Secondary' as={CustomToggle} id="dropdown-custom-components">
                                <Image className='menu-links' src={blankPfp} alt='PFP' />
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item>
                                    <Link className = 'dropdownLinks' to='/PageNotFound'>My profile</Link>
                                </Dropdown.Item>
                                <Dropdown.Item>
                                    <Link className = 'dropdownLinks' to='/Homeowners'>Dashboard</Link>
                                </Dropdown.Item>
                                <Dropdown.Divider />
                                <Dropdown.Item>
                                    <GoogleLogin
                                        onSuccess={credentialResponse => {
                                            console.log(credentialResponse);
                                        }}
                                        onError={() => {
                                            console.log('Login Failed');
                                        }}
                                    />
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                            
                        </li>
                    </ul>
                </div>
                
            </div>
        </nav>
    </>
  )
}

export default Menu