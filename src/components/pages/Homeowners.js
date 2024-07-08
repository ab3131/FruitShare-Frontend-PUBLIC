import React from 'react'
import '../../App.css'
import './Homeowners.css'
import Button from '../Button'
import { Link } from 'react-router-dom'


function Homeowners() {
  return (
    <>
      <center>
        <div className = "header">
          <h1 className = "heady"> The Process </h1>
        
        </div>
        <div className = "firstStep">
            <h4>To begin, please submit a {"\t"}
            <Link to='/Donations'>
              pick request.
            </Link>
            {"\t"}This request will be distributed to all volunteers in the vicinity 
            who are available at your specified date and time.
            </h4>
          
          
          <h4>Then, a certified volunteer will come to your house at the scheduled date and time.
          
          </h4>
          
        </div>
      </center>
    </>
  )
}

export default Homeowners