import React from 'react'
import '../../App.css'
import './FAQ.css'
import { Link } from 'react-router-dom'
function FAQ() {
    return (
      <>
      <div className = 'question'>
          <h2>How do I submit a pick request?</h2>
          <h4>You can submit a pick request {'\t'}
          
          <Link to='/Donations?request=new'>
                here
        </Link>
        .
        {'\t'}
        You can find more details about pick requests on our {'\t'}
        <Link to='/Homeowners'>
                Homeowners page.
        </Link>
        </h4>

    </div>
    <br></br>
    <div className = 'question'>
    <h2>How do I volunteer?</h2>
          <h4>Visit our volunteers page {'\t'}
          
          <Link to='/Volunteer'>
                here
        </Link>
        {'\t'}
        to contact us about volunteering.
        </h4>
    </div>
      </>
    )
  }
  
  export default FAQ