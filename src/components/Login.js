import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import blankPfp from '../components/images/blank-pfp.png';
import Dropdown from 'react-bootstrap/Dropdown';
import Image from 'react-bootstrap/Image';

import { GoogleLogin, googleLogout } from '@react-oauth/google'; // Assuming @react-oauth/google supports promise-based login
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
    profilePicture: blankPfp,
    userId: '',
  });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLoginSuccess = () => {
    return new Promise((resolve, reject) => {
      // Handle Google Login here
      GoogleLogin({
        clientId: "332943722824-73bhnp0fu9rm0ku8fnjpnqoit49o9544.apps.googleusercontent.com",
        onSuccess: credentialResponse => {
          const decoded = jwtDecode(credentialResponse.credential);
          const userData = {
            name: decoded.name,
            profilePicture: decoded.picture,
            userId: decoded.sub,
          };
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
          console.log('Logged in as: ' + userData.name + ". With id: " + userData.userId);
          resolve(userData); // Resolve the promise with user data upon successful login
        },
        onError: error => {
          console.log('Login Failed:', error);
          reject(error); // Reject the promise if login fails
        }
      });
    });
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
            clientId="332943722824-73bhnp0fu9rm0ku8fnjpnqoit49o9544.apps.googleusercontent.com"
            onSuccess={handleLoginSuccess}
            onError={() => {
              console.log('Login Failed');
              alert('There was an error signing in');
            }}
          />
        </Dropdown.Item>
      );
    }
  };

  const handleLogin = () => {
    handleLoginSuccess()
      .then(userData => {
        console.log('Login Successful:', userData);
      })
      .catch(error => {
        console.error('Login Error:', error);
        alert('There was an error signing in');
      });
  };

  return (
    <Dropdown>
      <Dropdown.Toggle as={CustomToggle} id="dropdown-custom-components">
        <Image className='menu-links' src={user.profilePicture} alt='PFP' />
      </Dropdown.Toggle>

      <Dropdown.Menu>
        {renderDropdownMenu()}
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default Login;



// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import blankPfp from '../components/images/blank-pfp.png';
// import Dropdown from 'react-bootstrap/Dropdown';
// import Image from 'react-bootstrap/Image';

// import { GoogleLogin, googleLogout } from '@react-oauth/google';
// import { jwtDecode } from 'jwt-decode'; // Corrected import

// const CustomToggle = React.forwardRef(({ children, onClick }, ref) => (
//   <a
//     href="#"
//     ref={ref}
//     onClick={(e) => {
//       e.preventDefault();
//       onClick(e);
//     }}
//     style={{ border: 'none', background: 'none', padding: 0 }}
//   >
//     {children}
//   </a>
// ));

// function Login() {
//   const [user, setUser] = useState({
//     name: '',
//     profilePicture: blankPfp,
//     userId: '',
//   });

//   useEffect(() => {
//     const storedUser = JSON.parse(localStorage.getItem('user'));
//     if (storedUser) {
//       setUser(storedUser);
//     }
//   }, []);

//   const handleLoginSuccess = (credentialResponse) => {
//     const decoded = jwtDecode(credentialResponse.credential);
//     const userData = {
//       name: decoded.name,
//       profilePicture: decoded.picture,
//       userId: decoded.sub,
//     };
//     setUser(userData);
//     localStorage.setItem('user', JSON.stringify(userData));
//     console.log('Logged in as: ' + userData.name + ". With id: " + userData.userId);
//   };

//   const handleLogout = () => {
//     setUser({
//       name: '',
//       profilePicture: blankPfp,
//       userId: '',
//     });
//     localStorage.removeItem('user');
//     googleLogout();
//   };

//   const renderDropdownMenu = () => {
//     if (user.userId) {
//       return (
//         <>
//           <Dropdown.Item>
//             <Link className="dropdownLinks" to="/PageNotFound">My profile</Link>
//           </Dropdown.Item>
//           <Dropdown.Item>
//             <Link className="dropdownLinks" to="/Homeowners">Dashboard</Link>
//           </Dropdown.Item>
//           <Dropdown.Divider />
//           <Dropdown.Item onClick={handleLogout}>
//             Logout
//           </Dropdown.Item>
//         </>
//       );
//     } else {
//       return (
//         <Dropdown.Item>
//           <GoogleLogin
//             clientId="your-client-id.apps.googleusercontent.com"
//             onSuccess={handleLoginSuccess}
//             onError={() => {
//               console.log('Login Failed');
//               alert('There was an error signing in');
//             }}
//           />
//         </Dropdown.Item>
//       );
//     }
//   };

//   return (
//     <Dropdown>
//       <Dropdown.Toggle as={CustomToggle} id="dropdown-custom-components">
//         <Image className='menu-links' src={user.profilePicture} alt='PFP' />
//       </Dropdown.Toggle>

//       <Dropdown.Menu>
//         {renderDropdownMenu()}
//       </Dropdown.Menu>
//     </Dropdown>
//   );
// }

// export default Login;
