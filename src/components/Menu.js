import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import './Menu.css'

function Menu() {
  const [click, setClick] = useState(false);
  const handleClick = () => setClick(!click)
    return (
    <>
        <nav className="menu">
            <div className="menu-container">
                <Link to="/" className="menu-logo">
                    Fruit Distribution
                </Link>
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
                </ul>
            </div>
        </nav>
    </>
  )
}

export default Menu