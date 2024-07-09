import React from 'react'
import '../../App.css'
import './Homeowners.css'
import Button from '../Button'
import { Link } from 'react-router-dom'
import {BsCalendar2Check} from "react-icons/bs"
import { CiApple } from "react-icons/ci";
import { IoPieChartSharp } from "react-icons/io5";
import { PiHandshakeDuotone } from "react-icons/pi";
import processinfographic from '../images/theprocessinfographic.png'


function Homeowners() {
  return (
    <>
      <div className = "header">
          <h1 className = "heady"> The Process </h1>
        
          <div className = "firstStep">
              <h4>To begin, please submit a {"\t"}
              <Link to='/Donations?request=new'>
                pick request.
              </Link>
              </h4>
              
            
          </div>
          <div>
            <center>
              <img className="processinfo" src = {processinfographic} alt="Volunteer Image"></img>
            </center>
          </div>
        </div>
    </>
  )
}

export default Homeowners