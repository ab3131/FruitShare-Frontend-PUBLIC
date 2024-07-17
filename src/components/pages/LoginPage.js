import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../../App.css'
import './LoginPage.css'
import Button from '../Button.js'

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("")
  return (
    <>

    <div className = 'parentdiv1'>
      <div className='loginContainer'>
      
        <h1>Sign In</h1>
        <h4>Username:</h4>
        <input className='inputfield' id="username" value = {username} type="text"/>
        <h4>Password:</h4>
        <input className='inputfield' id="password" value={password} type="text" />
        <div clasName='loginButtons'>
          <Button className='variant1'>Login</Button>
          <Link to='/SignUpPage'>Don't have an account?</Link>
        </div>
      </div>
      </div>
    </>
  )
}

export default LoginPage