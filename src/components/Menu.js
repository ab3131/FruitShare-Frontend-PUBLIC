import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { IoClose, IoMenu } from "react-icons/io5";
import './Menu.css';
import Login from './Login'; // Import the Login component

function Menu() {
  
    return (
    <>
      <nav className="menu">
        <div className="menu-container">
          <Link to="/" className="menu-logo">
            FruitShare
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
                <Login /> {/* Use the Login component here */}
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Menu;
