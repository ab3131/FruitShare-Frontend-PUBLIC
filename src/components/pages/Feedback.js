import React from 'react'
import '../../App.css'
import { Link } from 'react-router-dom'
import Question from '../Question'

function Feedback() {
  return (
    <>

        <center>
            <div className = 'feedbackForm'>
            <iframe  src="https://docs.google.com/forms/d/e/1FAIpQLSdTKtc5eG49IWYFgULGnx7XcctmF9q0esUZ5DkxTqSAfVlnyA/viewform?embedded=true" alt='Loading Feedback Form' width="640" height="870" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe>
            </div>
            </center>
            
    </>
  )
}

export default Feedback