import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../../App.css'
import './LoginPage.css'
import Button from '../Button.js'

import { useNavigate } from 'react-router-dom'


function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  //check for email. If email exists, check password. 
  //If both line up, login and go to homepage. 
  const handleSignin = async (email, password) => {
    try {
      const response1 = await axios.get(`http://localhost:9090/api/checkForUser/${email}`);
      const data1 = response1.data;
      if (data1) {
        // Check if password lines up with this user
        // If both line up, login and go to homepage. 
        const response2 = await axios.get(`http://localhost:9090/api/findUserByEmail/${email}`);
        const data2 = response2.data;
        if (data2.password.toString() === password) {
          localStorage.setItem('userEmail', email.toString());
          alert("Login succesful")
          navigate('/')
        } else {
          alert("Username or password is incorrect");
        }
      } else {
        alert("Account with this email does not exist");
      }
    } catch (error) {
      console.log(error.message);
      alert("There was an error processing your request, please try again later");
    }
  }

  return (
    <>

    <div className = 'parentdiv1'>
      <div className='loginContainer'>
      
        <h1>Sign In</h1>
        <h4>Email:</h4>
        <input className='inputfield' id="email" value={email} type="text" onChange={(e) => setEmail(e.target.value)}/>
        <h4>Password:</h4>
        <input className='inputfield' id="password" value={password} type="password"  onChange={(e) => setPassword(e.target.value)}/>
        <div clasName='loginButtons'>
          <Button className='variant1' onClick={() => handleSignin(email, password)}>Login</Button>
          <Link to='/SignUpPage'>Don't have an account?</Link>
        </div>
      </div>
      </div>
    </>
  )
}

export default LoginPage