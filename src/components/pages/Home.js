import React from 'react'
import '../../App.css'
import './Home.css'
import fpfi from '../images/fruitfestPlaceholder.png'
import Button from '../Button'
import { Link } from 'react-router-dom'

function Home () {
    return (
        <>
            <div className='bodyContainer'>
                <div className='columnLeft'>
                    <h1>We don't let any fruits go to waste</h1>
                    <h4>Join our mission to link homeowners with a surpluss of fruits to communities and organizations that could benefit from extra food. </h4>
                    
                    <Link to='/Donations?request=new'>
                        <Button className='variant1'>Donate</Button>
                    </Link>
                    <Link to='/Homeowners'>
                        <Button className='variant2'>Learn More</Button>
                    </Link>
                </div>
                
                <div className='columnRight'>
                    <img className="mainImage" src = {fpfi} alt="Cool Image"></img>
                </div>
            </div>
        </>
    )
}

export default Home;