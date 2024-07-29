import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../../App.css';
import './SignUpPage.css';
import Button from '../Button.js';

import { useNavigate } from 'react-router-dom'

function SignUpPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const handleAccountSubmit = async (username, password, email) => {
    try {
      const response = await axios.get(`http://localhost:9090/api/checkForUser/${email}`);
      const data = response.data;
      if(data) {
        alert("Account with this email already exists");
      } else {
        createNewAccount(username, password, email);
      }
    } catch (error) {
      console.log(error.message);
      alert("There was an error creating your account, please try again in a moment");
    }
  }

  const createNewAccount = async (username, password, email) => {
    try {
      await axios.post('http://localhost:9090/api/addNewUser', {
        "username": username.toString(),
        "password": password.toString(),
        "email": email.toString()
      });

      localStorage.setItem('userEmail', email.toString());
      alert("Account created successfully!");
      window.location.reload();
      navigate('/')
    } catch (error) {
      console.log(error.message);
    }
  }
    
  return (
    <div className='parentdiv'>
      <div className='signUpContainer'>
        <h1>Create a FruitShare Account</h1>
        <div className='inputElementsParent'>
          <div className='inputElements'>
            <h4>Email:</h4>
            <input className='inputfield' id="email" value={email} onChange={(e) => setEmail(e.target.value)} type="text"/>
            <br/>
            <h4>Username:</h4>
            <input className='inputfield' id="username" value={username} type="text" onChange={(e) => setUsername(e.target.value)}/>
            <br/>
            <h4>Password:</h4>
            <input className='inputfield' id="password" value={password} type="password" onChange={(e) => setPassword(e.target.value)}/>
            <br/>
            <div className='signupButtons'>
              <Button className='variant1' onClick={() => handleAccountSubmit(username, password, email)}>Sign Up</Button>
              <Link to='/LoginPage'>Already have an account?</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;
