import React from 'react'
import '../../App.css'
import './Homeowners.css'
import Button from '../Button'
import { Link } from 'react-router-dom'
import {BsCalendar2Check} from "react-icons/bs"
import { CiApple } from "react-icons/ci";
import { IoPieChartSharp } from "react-icons/io5";
import { PiHandshakeDuotone } from "react-icons/pi";


function Homeowners() {
  return (
    <>
      <div className = "header">
          <h1 className = "heady"> The Process </h1>
        
          <div className = "firstStep">
              <h2><BsCalendar2Check /></h2>
              <h4>To begin, please submit a {"\t"}
              <Link to='/Donations?request=new'>
                pick request.
              </Link>
              {"\t"}This request will be distributed to all volunteers in the vicinity who are available at your specified date and time.</h4>
            
          </div>
        </div>
    </>
  )
}

export default Homeowners